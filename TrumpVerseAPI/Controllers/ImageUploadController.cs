using Microsoft.AspNetCore.Mvc;

namespace TrumpVerseAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ImageUploadController : ControllerBase
{
    private readonly IWebHostEnvironment _webHostEnvironment;

    public ImageUploadController(IWebHostEnvironment webHostEnvironment)
    {
        _webHostEnvironment = webHostEnvironment;
    }
    
    [HttpPost]
    public async Task<IActionResult> Post (IFormFile file) // IFormFile tar i mot bildet, i http post-requesten fra frontend, som parameter.
    {
        try
        {
            string webRootPath = _webHostEnvironment.WebRootPath;   // Filstien for wwwroot hentes.
            string absolutePath = Path.Combine(webRootPath, "images", file.FileName);   // Filstien for bildet dannes

            Console.WriteLine($"Uploading file to: {absolutePath}");
            // Lagring av fil i webapiet. bruker filestream. Overfører bytes til apiet.
            using(var fileStream = new FileStream(absolutePath, FileMode.Create))
            {
                await file.CopyToAsync(fileStream);
            }
            return Created();
        }
        catch
        {

            Console.WriteLine($"Error uploading file");
            return StatusCode(StatusCodes.Status500InternalServerError); 
        }
    }

    [HttpPut]
    public async Task<IActionResult> Put(IFormFile file)
    {
        try
        {
            string webRootPath = _webHostEnvironment.WebRootPath;
            string absolutePath = Path.Combine(webRootPath, "images", file.FileName);

            Console.WriteLine($"Uploading file to: {absolutePath}");

            using (var fileStream = new FileStream(absolutePath, FileMode.Create))
            {
                await file.CopyToAsync(fileStream);
            }

            return Ok(new { url = $"/images/{file.FileName}" });
        }
        catch
        {
            Console.WriteLine("Error uploading file");
            return StatusCode(StatusCodes.Status500InternalServerError);
        }
    }
}