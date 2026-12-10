local plugins = {}

for _, name in ipairs(plugins) do
  require("plugins." .. name)
end
