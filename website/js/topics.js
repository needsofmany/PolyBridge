(function () {
  var topics = Array.from(document.querySelectorAll('.topic-list > details'));
  var expand = document.getElementById('topics-expand');
  var collapse = document.getElementById('topics-collapse');
  var print = document.getElementById('topics-print');
  var printState = null;

  function setAll(open) {
    topics.forEach(function (topic) {
      topic.open = open;
    });
  }

  expand.addEventListener('click', function () { setAll(true); });
  collapse.addEventListener('click', function () { setAll(false); });

  window.addEventListener('beforeprint', function () {
    if (printState === null) {
      printState = topics.map(function (topic) { return topic.open; });
    }
    setAll(true);
  });

  window.addEventListener('afterprint', function () {
    if (printState === null) return;
    topics.forEach(function (topic, index) {
      topic.open = printState[index];
    });
    printState = null;
  });

  print.addEventListener('click', function () { window.print(); });
})();
