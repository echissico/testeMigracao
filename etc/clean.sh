#!/bin/bash

echo "---------------------------------------------------------"
echo " # List cedsif-mrnt-api images before executing"
echo "---------------------------------------------------------"
docker images "local:5000/cedsif-mrnt-web*"
echo "---------------------------------------------------------"
echo ""
echo "---------------------------------------------------------"
echo " # List cedsif-mrnt-api containers before executing"
echo "---------------------------------------------------------"
docker ps --filter ancestor=local:5000/cedsif-mrnt-web:v1.0.0
echo "---------------------------------------------------------"
echo ""

echo "---------------------------------------------------------"
echo " # Removing cedsif-mrnt-api containers exicted"
echo "---------------------------------------------------------"
docker rm -f  -v $(docker ps --filter ancestor=local:5000/cedsif-mrnt-web:v1.0.0 --filter status=exited -q 2>/dev/null) 2>/dev/null
echo "---------------------------------------------------------"
echo ""
echo "---------------------------------------------------------"
echo "# Removing all cedsif-mrnt-api images and [ images with <none> repository and <none>  tag ]"
echo "---------------------------------------------------------"
docker rmi -f $(docker images --filter dangling=true -q 2>/dev/null) 2>/dev/null
docker rmi -f  $(docker images "local:5000/cedsif-mrnt-web*" -q 2>/dev/null) 2>/dev/null
echo "---------------------------------------------------------"
echo ""
echo "---------------------------------------------------------"
echo "# List cedsif-mrnt-api images and container after manuntenção "
docker images "local:5000/cedsif-mrnt-web*"
docker ps --filter ancestor=local:5000/cedsif-mrnt-web:v1.0.0
