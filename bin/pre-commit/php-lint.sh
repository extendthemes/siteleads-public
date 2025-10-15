#!/bin/sh
#format the php code to the path provided by the lint staged plugin
vendor/bin/phpcbf --standard=phpcs.xml $@

status=$?

#php code sniffer returns 1 when it updates a file. The lint staged plugin expects to return 1 on success so we use
#this bash file to transform a 1 return status to a 0
[ $status -eq 1 ] && exit 0 || exit $status
