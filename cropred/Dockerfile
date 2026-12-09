# cropRED add-on, built on the Home Assistant Community Add-on "Node-RED" (MIT).
FROM ghcr.io/hassio-addons/node-red:22.2.2

# Same Home Assistant node version as the source flows.
WORKDIR /opt
RUN npm install --no-audit --no-fund --no-update-notifier --omit=dev --save-exact \
        node-red-contrib-home-assistant-websocket@0.80.3 \
    && npm cache clear --force
WORKDIR /

COPY rootfs /
COPY LICENSE.md /opt/cropred/LICENSE.md

# Exact third-party list of this very image.
RUN chmod +x /etc/s6-overlay/s6-rc.d/init-cropred/run \
    && node /opt/cropred/notices.js > /opt/cropred/THIRD-PARTY-NOTICES

LABEL \
    io.hass.type="addon" \
    io.hass.version="0.0.3-probe" \
    io.hass.name="cropRED" \
    org.opencontainers.image.title="cropRED" \
    org.opencontainers.image.version="0.0.3-probe"
