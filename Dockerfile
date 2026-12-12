FROM caddy:2-alpine
COPY . /srv
RUN mv /srv/Caddyfile /etc/caddy/Caddyfile
