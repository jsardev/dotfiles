# Feed ssh the prd1 public key from Triwarden's metadata instead of keeping a .pub file.
prd1() {
  local keys="$HOME/Library/Group Containers/FX3VR69P5K.io.github.sinhong2011.triwarden/agent-public-keys.json"
  local blob
  blob=$(jq -r '.entries[] | select(.name == "infra/servers/prd1") | .publicBlob' "$keys") || return
  ssh -i =(print -r -- "ssh-ed25519 $blob infra/servers/prd1") prd1 "$@"
}
