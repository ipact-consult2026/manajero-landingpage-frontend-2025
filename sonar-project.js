const sonarqubeScanner = require ('sonarqube-scanner');

sonarqubeScanner({
    serverUrl : 'http://185.192.96.18:31265/:31265/',
    options : {
        'sonar.projectDescription': 'manajero-client-webapp Sonar Analysis Backend',
        'sonar.projectName':'manajero-client-webapp',
        'sonar.projectKey':'manajero-client-webapp',
        'sonar.login':'sqp_21e46ee3e8ed1ce1a1ff9fe2254fe4852b20b42d',
        'sonar.projectVersion':'1.0',
        'sonar.language':'js',
        'sonar.sourceEncoding':'UTF-8',
        'sonar.sources':'.',
    }
},()=>{});
