def getGitBranchName() { 
                return scm.branches[0].name 
            }
def branchName
def targetBranch

pipeline {
  agent any 
	environment {
     DOCKERHUB_USERNAME = "mariemmnijli"
     DEV_TAG = "${DOCKERHUB_USERNAME}/frontclient:v1.0.0-dev"
     STAGING_TAG = "${DOCKERHUB_USERNAME}/frontclient:v1.0.0-staging"
     PROD_TAG = "${DOCKERHUB_USERNAME}/frontclient:v1.0.0-prod"
    }
	parameters {
	string(name: 'BRANCH_NAME', defaultValue: "${scm.branches[0].name}", description: 'Git branch name')
        string(name: 'CHANGE_ID', defaultValue: '', description: 'Git change ID for merge requests')
	string(name: 'CHANGE_TARGET', defaultValue: '', description: 'Git change ID for the target merge requests')
    }
 tools {
        nodejs 'NodeJsManjero'
    }
   


  stages {
	  stage('Check Node.js version') {
  steps {
    sh 'node --version'
  }
}

stage('Check Angular CLI version') {
  steps {
    sh 'ng version'
  }
}
    stage('Github') { 
      steps {
	script { 
	branchName = 'main' //params.BRANCH_NAME
        targetBranch = branchName
		
          git branch: branchName,
          url: 'https://github.com/ipactconsult/manajero-client-webapp.git',
          credentialsId: '25de6556-1ef2-49dd-87ff-cbad5afa4622'
      }
	  echo "Current branch name: ${branchName}"
	  echo "Current branch name: ${targetBranch}"
      }
    }
        stage('Clean') {
            steps {
                sh 'npm cache clean --force'
            }
        }

        stage('Install') {
            steps {
                sh 'npm install'
            }
        }
          
 //     stage ('Clean install') {
	// when {
 //         expression { 
 //           (params.CHANGE_ID != null)  && ((targetBranch == 'develop') || (targetBranch == 'main') || (targetBranch == 'staging'))
 //            }
 //     }
	// steps {
 //        sh 'npm ci'
 //        echo 'clean stage done'
 //      }
 //    }
  
    stage ('Build') {
	when {
         expression { 
          (params.CHANGE_ID != null)  && ((targetBranch == 'develop') || (targetBranch == 'main') || (targetBranch == 'staging'))
            }
	  }
      steps {
                 sh 'ng build --output-path=dist'
      }
    }
     
    stage('Build Docker') {
    when {
        expression {
          (params.CHANGE_ID != null)  && ((targetBranch == 'main') || (targetBranch == 'staging') || (targetBranch == 'develop'))
        }
    }
    steps {
        script {
            if (targetBranch == 'staging') {
                sh "docker build -t ${STAGING_TAG} ."
            } else if (targetBranch == 'main') {
                sh "docker build -t ${PROD_TAG} ."
            } else if (targetBranch == 'develop') {
                sh "docker build -t ${DEV_TAG} ."
            }
        }
    }
}

        
     stage('Docker Login'){
	     when {
        expression {
          (params.CHANGE_ID != null)  && ((targetBranch == 'main') || (targetBranch == 'staging') || (targetBranch == 'develop'))
        }
    }
            steps{
                withCredentials([usernamePassword(credentialsId: 'my-dockerhub-creds', usernameVariable: 'DOCKERHUB_USERNAME', passwordVariable: 'DOCKERHUB_PASSWORD')]) {
                sh "docker login -u ${DOCKERHUB_USERNAME} -p ${DOCKERHUB_PASSWORD}"
    }
  }

        }
        
	stage('Docker Push'){
		when {
        expression {
          (params.CHANGE_ID != null)  && ((targetBranch == 'main') || (targetBranch == 'staging') || (targetBranch == 'develop'))
        }
    }
            steps{
                sh 'docker push $DOCKERHUB_USERNAME/frontclient --all-tags '
            }
        }

        stage('Deploy to Prod') {
            when {
                expression { 
			(params.CHANGE_ID != null)  && (targetBranch == 'main')
		}
            }
           steps {
		  sh "docker pull ${PROD_TAG}"
   		sh "docker run -d --name FrontClient-prod -p 4201:4201 ${PROD_TAG}"   
	   } 
	}



  
  }
}
