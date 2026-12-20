namespace WebApi.Services
{
    public class ImageFileService(IWebHostEnvironment environment)
    {
        private readonly IWebHostEnvironment _environment = environment;

        public void DeleteImage(string? imageUrl, string imageFolder)
        {
            if (string.IsNullOrWhiteSpace(imageUrl))
                return;

            var fileName = Path.GetFileName(imageUrl);
            if (string.IsNullOrWhiteSpace(fileName))
                return;

            var filePath = Path.Combine(GetUploadDirectory(imageFolder), fileName);
            if (System.IO.File.Exists(filePath))
                System.IO.File.Delete(filePath);
        }

        private string GetUploadDirectory(string imageFolder)
        {
            var webRootPath = _environment.WebRootPath ?? Path.Combine(_environment.ContentRootPath, "wwwroot");
            return Path.Combine(webRootPath, "uploads", imageFolder);
        }
    }
}
