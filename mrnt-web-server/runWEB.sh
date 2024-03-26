#!/bin/sh

java -Xms2g -Xmx2g -jar cedsif-mrnt-web.jar --spring.config.location=file:/opt/mrnt/config/mrntWeb.yml
