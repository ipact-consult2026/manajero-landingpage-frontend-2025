const sonarqubeScanner = require ('sonarqube-scanner');

sonarqubeScanner({
    serverUrl : 'http://localhost:9000/',
    options : {
        'sonar.projectDescription': 'manajero-client-webapp Sonar Analysis Backend',
        'sonar.projectName':'manajero-client-webapp',
        'sonar.projectKey':'manajero-client-webapp',
        'sonar.login':'sqp_5b21605acb9d9b1aa37cf23beabaa5eb1b689e86',
        'sonar.projectVersion':'1.0',
        'sonar.language':'js',
        'sonar.sourceEncoding':'UTF-8',
        'sonar.sources':'.',
    }
},()=>{});
