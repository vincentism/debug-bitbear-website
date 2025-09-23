FROM wordpress:php8.2-apache

# Install PostgreSQL development libraries (for pg-related tooling/extensions)
RUN apt-get update \
    && apt-get install -y libpq-dev \
    && docker-php-ext-configure pgsql -with-pgsql=/usr/local/pgsql \
    && docker-php-ext-install pdo pdo_pgsql pgsql

# Bundle PG4WP from the build context into WordPress wp-content
# - Copies the local pg4wp directory
# - Installs it into wp-content/pg4wp and adds the db.php drop-in
COPY pg4wp /usr/src/pg4wp
RUN set -eux; \
    mkdir -p /var/www/html/wp-content; \
    cp -r /usr/src/pg4wp /var/www/html/wp-content/pg4wp; \
    cp /var/www/html/wp-content/pg4wp/db.php /var/www/html/wp-content/db.php; \
    chown -R www-data:www-data /var/www/html/wp-content

ENTRYPOINT ["docker-entrypoint.sh"]
CMD ["apache2-foreground"]