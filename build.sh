#!/bin/bash

echo "1:$1"

for ARGUMENT in "$@"; do
	KEY=$(echo $ARGUMENT | cut -f1 -d=)
	VALUE=$(echo $ARGUMENT | cut -f2 -d=)

	case "$KEY" in
	--free) build_name="-free" ;;
	*) ;;
	esac

	case "$KEY" in
	--free-internal) build_name="-free-internal" ;;
	*) ;;
	esac

	case "$KEY" in
	--pro-internal) build_name="-pro-internal" ;;
	*) ;;
	esac

done

echo "build script: build$build_name"

export NODE_ENV=development
npm install --legacy-peer-deps --verbose --prefix "$1"
export NODE_ENV=production
npm run "build$build_name" --prefix "$1"
