namespace TrumpVerseAPI.Interfaces;
public interface IThought
{
    int? Id {get; set;}
    string? Title {get; set;}
    string? Content {get; set;}
    string? Category {get; set;}
    string? Platform {get; set;}
    string? Image {get; set;}
}