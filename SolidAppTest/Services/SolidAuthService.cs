namespace SolidAppTest.Services;
using Microsoft.JSInterop;
using SolidAppTest.Entity;

public class SolidAuthService
{
    private readonly IJSRuntime _js;
    public SolidAuthService(IJSRuntime js)
    {
        _js = js;
    }
    public async Task Login(string issuer)
        => await _js.InvokeVoidAsync("solidAuth.login", issuer);
    public async Task<bool> HandleRedirect()
        => await _js.InvokeAsync<bool>("solidAuth.handleRedirect");
    public async Task<string?> GetWebId()
        => await _js.InvokeAsync<string>("solidAuth.getWebId");
    public async Task<string> FetchText(string url)
        => await _js.InvokeAsync<string>("solidAuth.fetchText", url);
    public async Task<string> CreateFile(string url, string content)
        => await _js.InvokeAsync<string>("solidAuth.createFile", url, content);
    public async Task<string> CreateContainer(string url)
        => await _js.InvokeAsync<string>("solidAuth.createContainer", url);

    public async Task<List<PodItem>> ListContainer(string url) => await _js.InvokeAsync<List<PodItem>>(
            "solidAuth.listContainer", url);
    public async Task UploadBinaryFile(string url, string base64, string contentType) => await _js.InvokeVoidAsync(
            "solidAuth.uploadBinaryFile",
            url,
            base64,
            contentType
        );
}