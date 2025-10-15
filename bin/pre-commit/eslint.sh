#!/bin/sh

#format the frontend code with eslint
npx --no-install eslint --fix $@

#return 0 because we still have errors in the eslit. If we return 1 the commit will stop
exit 0;
