#!/bin/sh
# rebuild the single minified stylesheet the page loads
cd "$(dirname "$0")" && cat fonts/fonts.css style.css theme.css > /tmp/all.css && /home/claude/tools/node_modules/.bin/csso /tmp/all.css -o site.css && echo "site.css $(wc -c < site.css) bytes"
