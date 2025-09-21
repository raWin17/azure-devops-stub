const mockServer = require("mockttp").getLocal({ debug: true });

mockServer.start(8080).then(() => {
  console.log("Mock server started on port 8080");
  mockServer
    .forGet("/mocked-path")
    .thenReply(200, "A mocked response", { "content-type": "text/plain" });
  mockServer.forGet("/json").thenReply(200, `{name: 'test'}`);
  mockServer.forGet("/complex-json").thenReply(
    200,
    `{"menu": {
  "id": "file",
  "value": "File",
  "popup": {
    "menuitem": [
      {"value": "New", "onclick": "CreateNewDoc()"},
      {"value": "Open", "onclick": "OpenDoc()"},
      {"value": "Close", "onclick": "CloseDoc()"}
    ]
  }
}}`,
    { "content-type": "application/json" }
  );
  mockServer.forGet("/mocked-path").thenReply(200, "A mocked response");
});

process.on("exit", () => {
  mockServer.stop();
});
