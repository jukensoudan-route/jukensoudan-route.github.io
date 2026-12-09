/* QA02 isolated TEST; safe defaults; no network calls. */
(function(root){'use strict';
root.ROUTEQ_QA02_CONFIG=Object.freeze({
  environment:'isolated-test',origin:'https://test.kikeroute.jp',qaPath:'/hyogo/QA/',
  allowLineConnection:false,allowGasReadFromBrowser:false,allowPost:false,
  relatedQuestionLookupEnabled:false,questionOptionsUrl:''
});
})(typeof window!=='undefined'?window:globalThis);
