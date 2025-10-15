#!/bin/bash

#format the frontend code with eslint
npx --no-install prettier  --write "**/*.{json,scss,css}"
npx --no-install eslint --fix "**/*.js"

npm run format-php

exit 0;
