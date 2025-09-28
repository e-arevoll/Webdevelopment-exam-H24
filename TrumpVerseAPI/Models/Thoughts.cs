using TrumpVerseAPI.Interfaces;

namespace TrumpVerseAPI.Models;

public class Thoughts : IThought
{
    public int? Id {get; set;}
    public string? Title {get; set;}
    public string? Content {get; set;}
    public string? Category {get; set;}
    public string? Platform {get; set;}
    public string? Image {get; set;}
}