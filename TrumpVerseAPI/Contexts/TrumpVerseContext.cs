using Microsoft.EntityFrameworkCore;
using TrumpVerseAPI.Models;

namespace TrumpVerseAPI.Contexts;

public class TrumpVerseContext : DbContext
{
    public TrumpVerseContext(DbContextOptions<TrumpVerseContext> options):base(options){} 
    public required DbSet<Thoughts> Thoughts {get; set;}
    
}