using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileProviders;
using TrumpVerseAPI.Contexts;
using TrumpVerseAPI.Models;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

// Registrerer databasen
builder.Services.AddDbContext<TrumpVerseContext>(
    options=>options.UseSqlite("Data Source=Database/TrumpVerseDb.db")
    );

// CORS = Cross-Origin Resourve Sharing
builder.Services.AddCors(
    options => {
        options.AddPolicy(
            "AllowAll",  
            builder => builder
                .AllowAnyOrigin()
                .AllowAnyMethod()
                .AllowAnyHeader()
        );
    }
);


builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();
app.UseCors("AllowAll");

DefaultFilesOptions defaultFilesOptions = new DefaultFilesOptions();
defaultFilesOptions.DefaultFileNames.Add("index.html");
app.UseDefaultFiles(defaultFilesOptions);

// Konfigurerer nettsted for WeAPI
app.UseStaticFiles();

// Kode foreslått av AI Assistance i DevTools i Google Chrome den 10.12.24
// https://developer.chrome.com/docs/devtools/ai-assistance
app.UseStaticFiles(new StaticFileOptions
       {
           FileProvider = new PhysicalFileProvider(
               Path.Combine(Directory.GetCurrentDirectory(),"wwwroot", "images")),
           RequestPath = "/images"
       });

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
