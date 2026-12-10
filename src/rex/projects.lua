local projects_root = os.getenv("HOME") .. "/Workshop"

local function normalize_path(path)
  return (path:gsub("/+$", ""))
end

local function project_name(path)
  return path:match("([^/]+)$") or path
end

local function block_cwds(block_id)
  local ok, proc = pcall(function()
    return rex.block.call("com.superlogical.terminal", "process", { block_id = block_id })
  end)
  if not ok or type(proc) ~= "table" then
    return {}
  end

  local cwds = {}
  for _, entry in ipairs({ proc.foreground, proc.child }) do
    if type(entry) == "table" and entry.cwd ~= nil then
      cwds[#cwds + 1] = entry.cwd
    end
  end
  for _, entry in ipairs(type(proc.ancestors) == "table" and proc.ancestors or {}) do
    if type(entry) == "table" and entry.cwd ~= nil then
      cwds[#cwds + 1] = entry.cwd
    end
  end
  return cwds
end

local function open_sessions()
  local listed = rex.call("session.list")
  local open = {}

  for _, session in ipairs(type(listed) == "table" and listed.sessions or {}) do
    local cwds = {}
    local blocks = rex.call("session.list_blocks", { session_id = session.session_id })
    for _, block in ipairs(type(blocks) == "table" and blocks.blocks or {}) do
      if block.creator_name == "com.superlogical.terminal" then
        for _, cwd in ipairs(block_cwds(block.block_id)) do
          cwds[#cwds + 1] = cwd
        end
      end
    end
    open[#open + 1] = {
      session_id = session.session_id,
      label = session.label,
      cwds = cwds,
    }
  end

  return open
end

local function session_holding(open, path)
  local target = normalize_path(path)
  local inside = nil

  for _, session in ipairs(open) do
    for _, cwd in ipairs(session.cwds) do
      local current = normalize_path(cwd)
      if current == target then
        return session
      end
      if inside == nil and current:sub(1, #target + 1) == target .. "/" then
        inside = session
      end
    end
  end

  if inside ~= nil then
    return inside
  end

  local name = project_name(target)
  for _, session in ipairs(open) do
    if session.label == name then
      return session
    end
  end
end

local function list_projects(open)
  local result = rex.exec({ "find", projects_root, "-mindepth", "1", "-maxdepth", "1",
    "-type", "d", "-not", "-name", ".*" })
  if result == nil or not result.ok then
    return {}
  end

  local items = {}
  for path in result.stdout:gmatch("[^\n]+") do
    local name = project_name(path)
    local existing = session_holding(open, path)
    items[#items + 1] = {
      id = path,
      title = name,
      subtitle = "~/Workshop/" .. name,
      icon = existing and "terminal" or "folder",
      detail = existing and "open" or nil,
    }
  end
  table.sort(items, function(a, b) return a.title:lower() < b.title:lower() end)
  return items
end

rex.action{
  name = "open_project",
  title = "Open Project",
  description = "Open a project from ~/Workshop, reusing its session when it exists",
  category = "Sessions",
  keywords = "open project session new workshop",
  args = { dir = "string?", new = "boolean?" },
  run = function(ctx, args)
    local scanned, open = pcall(open_sessions)
    if not scanned or type(open) ~= "table" then
      open = {}
    end
    local path = args.dir

    if path == nil then
      local picked = rex.ui.pick{
        title = "Open Project",
        placeholder = "Search projects or type a path",
        allow_other = true,
        items = list_projects(open),
      }
      if picked == nil then
        return
      end
      path = type(picked) == "table" and picked.text or picked
    end

    path = path:gsub("^~", os.getenv("HOME"))
    local check = rex.exec({ "test", "-d", path })
    if check == nil or not check.ok then
      error("no such directory: " .. path, 0)
    end

    local existing = session_holding(open, path)
    local force_new = args.new == true or args.new == "true"
    local session_id
    local reused = false

    if existing ~= nil and not force_new then
      session_id = existing.session_id
      reused = true
    else
      local created, err = rex.call("session.create", {
        label = project_name(normalize_path(path)),
        initial_windows = {
          {
            window_label = "Terminal",
            layout = rex.layout.block{
              flavor = "com.superlogical.terminal.shell",
              options = { cwd = path },
            },
          },
        },
      })
      if created == nil then
        error(err, 0)
      end
      session_id = created.session_id
    end

    if ctx.client_id ~= nil and (ctx.origin == "palette" or ctx.origin == "key") then
      pcall(rex.client.queue, "session.select", { session_id = session_id })
    end

    return { session_id = session_id, reused = reused }
  end,
}
