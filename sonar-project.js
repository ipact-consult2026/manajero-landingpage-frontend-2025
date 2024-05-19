const sonarqubeScanner = require ('sonarqube-scanner');

sonarqubeScanner({
    serverUrl : 'http://194.146.13.51:9000/',
    options : {
        'sonar.projectDescription': 'manajero-client-webapp Sonar Analysis Backend',
        'sonar.projectName':'manajero-client-webapp',
        'sonar.projectKey':'manajero-client-webapp',
        'sonar.login':'squ_3ef2e5cd93dcc08dc9bdb37c88055f7d11902359',
        'sonar.projectVersion':'1.0',
        'sonar.language':'js',
        'sonar.sourceEncoding':'UTF-8',
        'sonar.sources':'.',
    }
},()=>{});
