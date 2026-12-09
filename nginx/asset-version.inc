# Versioned links to the stylesheet and the two open scripts, so browsers that cached them for days (before no-cache) fetch them afresh.
# Only the self-hosted copy is rewritten; bump v only if these were ever served with a long cache lifetime again.
sub_filter 'href="css/app.css"' 'href="css/app.css?v=2"';
sub_filter 'src="public/login.js"' 'src="public/login.js?v=2"';
sub_filter 'src="public/legal.js"' 'src="public/legal.js?v=2"';
