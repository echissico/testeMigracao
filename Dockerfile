FROM node:14.18-alpine as mrnt-web
WORKDIR /app
COPY package.json /app
RUN npm install --silent
COPY . .
RUN npm run build


FROM nginx:alpine
VOLUME /var/cache/nginx
COPY --from=dist/cedsif-mrnt-web app/dist /usr/share/nginx/html
COPY ./config/nginx.conf /etc/nginx/conf.d/default.conf


# docker build -t rnet-web .
# docker run -p 8083:80 rnet-web
