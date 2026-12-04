# Use the official Nginx image as the base image
FROM nginx:alpine@sha256:7fc0fb4af7bf006aeb31aea88069976060f8f0a0a86b667126742cc17f4e31ae

# Links Docker image with repository
LABEL org.opencontainers.image.source=https://github.com/hugobatista/intellireading-www


# Create a new user 'wwwuser' for running Nginx processes.
# Alpine uses addgroup/adduser instead of useradd.
RUN addgroup -S wwwuser && \
    adduser -S -D -H -G wwwuser wwwuser && \
    # Change ownership of the Nginx web root directory to 'wwwuser' to allow file operations
    chown -R wwwuser:wwwuser /usr/share/nginx/html && \
    # Change ownership of the cache directory to 'wwwuser' so Nginx can write cache files
    chown -R wwwuser:wwwuser /var/cache/nginx/ && \
    # Change ownership of the log directory to 'wwwuser' to enable logging
    chown -R wwwuser:wwwuser /var/log/nginx/ && \
    # Create an empty file for Nginx's PID and change its ownership to 'wwwuser'
    # This is necessary because Nginx, by default, tries to write its PID to /var/run/nginx.pid
    mkdir -p /var/run && \
    touch /var/run/nginx.pid && \
    chown -R wwwuser:wwwuser /var/run/nginx.pid

# Copy custom nginx configuration
COPY ./nginx.conf /etc/nginx/nginx.conf

# Copy the content of the local dist directory (built site) to the document root
# of Nginx in the container
COPY ./dist/. /usr/share/nginx/html

# Switch to the 'wwwuser' for running the Nginx server
# This enhances security by avoiding running the server as root
USER wwwuser

# HEALTHCHECK instruction checks the container health by accessing the root URL
# and expects a successful HTTP response. The health check is configured with 
# specific intervals, timeouts, start periods, and retry limits.
HEALTHCHECK --interval=30s --timeout=30s --start-period=5s --retries=3 \
CMD wget -q -O /dev/null "http://127.0.0.1:8080/" || exit 1
