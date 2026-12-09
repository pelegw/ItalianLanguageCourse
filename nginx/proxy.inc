proxy_pass $app;
proxy_http_version 1.1;
proxy_set_header Host $http_host;
proxy_set_header X-Real-IP $remote_addr;
proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
proxy_set_header X-Forwarded-Proto $scheme;
proxy_read_timeout 30s;
# A response larger than the buffers is passed on as it comes, never spooled to a temporary file: nothing of it on disk,
# and no "buffered to a temporary file" warning, which carries the whole request line (query string included).
proxy_max_temp_file_size 0;
