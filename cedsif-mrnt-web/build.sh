#!/bin/bash

APPLICATION_NAME=cedsif-mrnt-web
DOCKER_REGISTRY="local:5000"
DOCKER_IMAGE=${DOCKER_REGISTRY}/${APPLICATION_NAME}

TAG_VERSION=v1.0.0
docker build -t ${DOCKER_IMAGE}:${TAG_VERSION} .
docker push ${DOCKER_IMAGE}

echo ""
echo "---------------------------------------"
echo " Imagem criada"
echo "---------------------------------------"
docker images ${DOCKER_IMAGE}:${TAG_VERSION}
echo "---------------------------------------"
