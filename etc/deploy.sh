DOCKER_REGISTRY="local:5000"

UNIQUE_SERVER="172.31.4.127"

APPLICATION_NAME=cedsif-mrnt-web
MARATHON_URI="http://${UNIQUE_SERVER}:8080/v2/apps"
MARATHON_CREDENTIALS="admin:cedsif123"
APP_ENV="dev"
TAG_VERSION=v1.0.0

DOCKER_IMAGE=${DOCKER_REGISTRY}/${APPLICATION_NAME}:${TAG_VERSION}

MARATHON_APP_ID=/mrnt/${APP_ENV}/${APPLICATION_NAME}

API_BASE_URL="http://${UNIQUE_SERVER}:8990"
PORT=31737

curl -X PUT ${MARATHON_URI}${MARATHON_APP_ID} -H 'Content-Type: application/json' -u ${MARATHON_CREDENTIALS}  \
-d '{
  "id": "'${MARATHON_APP_ID}'",
  "cmd": null,
  "cpus": 1,
  "mem": 2048,
  "disk": 4096,
  "instances": 1,
  "constraints": [
    [
      "hostname",
      "UNIQUE"
    ],
    [
      "hostname",
      "CLUSTER",
      "'${UNIQUE_SERVER}'"
    ]
  ],
  "acceptedResourceRoles": [
    "*"
  ],
  "container": {
    "type": "DOCKER",
    "volumes": [],
    "docker": {
      "image": "'${DOCKER_IMAGE}'",
      "network": "BRIDGE",
      "portMappings": [
        {
          "containerPort": 80,
          "hostPort": '${PORT}',
          "servicePort": 10026,
          "protocol": "tcp",
          "labels": {}
        }
      ],
      "privileged": false,
      "parameters": [],
      "forcePullImage": true
    }
  },
  "env": {
    "API_BASE_URL": "'${API_BASE_URL}'",
    "PORT":"'${PORT}'"
  },
  "healthChecks": [
      {
        "gracePeriodSeconds": 300,
        "intervalSeconds": 60,
        "timeoutSeconds": 20,
        "maxConsecutiveFailures": 3,
        "delaySeconds": 15,
        "port":'${PORT}',
        "protocol": "TCP"
      }
    ],
  "labels": {
    "environment": "'${APP_ENV}'"
  },
  "portDefinitions": [
    {
      "port": 10026,
      "protocol": "tcp",
      "labels": {}
    }
  ]
}'

echo " deploy feito para imagem " ${DOCKER_IMAGE}
