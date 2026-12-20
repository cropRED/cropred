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
RUN chmod +x /etc/s6-overlay/s6-rc.d/init-cropred/run /etc/s6-overlay/s6-rc.d/cropred-startwerte/run \
    && CROPRED_VERSION="0.1.12-beta" node /opt/cropred/notices.js > /opt/cropred/THIRD-PARTY-NOTICES

# Labels name only cropRED: every label the base image sets about its own authors, project or license is overwritten here.
# io.hass.arch and io.hass.base.* stay as inherited: they describe the platform and the base system, not an author.
# License: PolyForm Noncommercial 1.0.0 (SPDX) plus the additional permissions in LICENSE.md.
LABEL \
    maintainer="cropRED <cropred@mailbox.org>" \
    io.hass.type="addon" \
    io.hass.version="0.1.12-beta" \
    io.hass.name="cropRED" \
    io.hass.description="Crop steering for your grow tent on Home Assistant and Node-RED" \
    org.opencontainers.image.title="cropRED" \
    org.opencontainers.image.description="Crop steering for your grow tent on Home Assistant and Node-RED. Source available: PolyForm Noncommercial 1.0.0 plus additional permissions, see LICENSE.md." \
    org.opencontainers.image.version="0.1.12-beta" \
    org.opencontainers.image.authors="cropRED <cropred@mailbox.org>" \
    org.opencontainers.image.vendor="cropRED" \
    org.opencontainers.image.licenses="PolyForm-Noncommercial-1.0.0" \
    org.opencontainers.image.url="https://github.com/cropRED/cropred" \
    org.opencontainers.image.source="https://github.com/cropRED/cropred" \
    org.opencontainers.image.documentation="https://github.com/cropRED/cropred" \
    org.opencontainers.image.revision="" \
    org.opencontainers.image.created=""
