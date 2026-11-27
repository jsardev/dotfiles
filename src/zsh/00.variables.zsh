export EDITOR='vim'

# SSH_AUTH_SOCK intentionally lives in ~/.zshenv (src/zshenv), so that
# non-interactive shells get it as well.

export PATH="$(brew --prefix)/bin:$PATH"
export PATH=$PATH:/usr/local/bin
export PATH=$PATH:/usr/local/sbin

export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools
# export PATH="/opt/homebrew/opt/openjdk/bin:$PATH"

export PATH=$PATH:$HOME/Tools/flutter/bin
export PATH=$PATH:$HOME/Tools/caddy
export PATH=$PATH:$HOME/.composer/vendor/bin
export PATH=$PATH:$HOME/.local/bin
export PATH=$PATH:$HOME/.poetry/bin
export PATH=$PATH:$HOME/.bun/bin
export PATH="$HOME/.poetry/bin:$PATH"

export PATH=/usr/local/opt/php@7.4/bin:$PATH
export PATH="/opt/homebrew/opt/php@8.2/bin:$PATH"
export PATH="/opt/homebrew/opt/php@8.2/sbin:$PATH"

export PNPM_HOME="/Users/jsarnowski/Library/pnpm"
export PATH="$PNPM_HOME:$PATH"

export LG_CONFIG_FILE="$HOME/.lazygit.yml"

export NODE_EXTRA_CA_CERTS="$(mkcert -CAROOT)/rootCA.pem"