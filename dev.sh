#!/bin/bash
export PATH="/Users/hannamaegreenfield/.nvm/versions/node/v24.14.1/bin:/Users/hannamaegreenfield/.local/bin:$PATH"
exec node node_modules/.bin/next dev --port 3000 --webpack
