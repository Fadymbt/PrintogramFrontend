// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production: false,
  // base_url: 'https://printogram.herokuapp.com',
  base_url: 'http://localhost:3000',
  firebase: {
    type: 'service_account',
    project_id: 'meanstackunisiegen',
    private_key_id: 'REDACTED',
    private_key:
      'REDACTED\n',
    client_email:
      'firebase-adminsdk-9ttms@meanstackunisiegen.iam.gserviceaccount.com',
    client_id: '115512042395023509950',
    auth_uri: 'https://accounts.google.com/o/oauth2/auth',
    token_uri: 'https://oauth2.googleapis.com/token',
    auth_provider_x509_cert_url: 'https://www.googleapis.com/oauth2/v1/certs',
    client_x509_cert_url:
      'https://www.googleapis.com/robot/v1/metadata/x509/firebase-adminsdk-9ttms%40meanstackunisiegen.iam.gserviceaccount.com',
    storageBucket: 'gs://meanstackunisiegen.appspot.com',
  },
};

/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.
