using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using TrumpVerseAPI.Contexts;
using TrumpVerseAPI.Models;

namespace TrumpVerseAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ThoughtController : ControllerBase
{
    private readonly TrumpVerseContext _thoughtContext;

    public ThoughtController(TrumpVerseContext thoughtContext)
    {
        _thoughtContext = thoughtContext;
    }

    [HttpGet]
    public async Task<ActionResult<List<Thoughts>>> Get()
    {
        try
        {
            List<Thoughts> thoughts = await _thoughtContext.Thoughts.ToListAsync();

            return Ok(thoughts);
        }
        catch (Exception)    
        {
            return StatusCode(StatusCodes.Status500InternalServerError);
        }
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<Thoughts?>> Get(int id) 
    {
        try
        {
            Thoughts? thoughtById = await _thoughtContext.Thoughts.FindAsync(id);
            if(thoughtById != null)
            {
                return Ok(thoughtById);
            }
            else
            {
                return NotFound();
            }
        }
        catch
        {
            return StatusCode(StatusCodes.Status500InternalServerError);
        }
    }

    [HttpGet]
    [Route("[action]/{Platform}/")]
    public async Task<ActionResult<List<Thoughts?>>> Get(string platform) 
    {
        try
        {
            List<Thoughts> thoughtByPlatform = await _thoughtContext
            .Thoughts
            .Where(
                thought=>
                    thought.Platform != null
                    &&
                    thought.Platform.ToLower().Contains(platform.ToLower())
            )
            .ToListAsync(); 
            if(thoughtByPlatform == null || !thoughtByPlatform.Any()) 
            {
                return NotFound();
            }
                return Ok(thoughtByPlatform);
        }
        catch
        {
            return StatusCode(StatusCodes.Status500InternalServerError);
        }
    }
    
    [HttpPost]
    public async Task<ActionResult<Thoughts>> Post(Thoughts newThought)
    {   
        try
        {
            _thoughtContext.Thoughts.Add(newThought);
            await _thoughtContext.SaveChangesAsync();
            return Ok(newThought);
        }
        catch
        {
            return StatusCode(StatusCodes.Status500InternalServerError);
        }
    }

    [HttpPut]
    public async Task<ActionResult<Thoughts>> Put(Thoughts updatedThought)
    {
        if (updatedThought == null)
        {
            return BadRequest("updatedThought is null.");
        }
        try 
        {
            _thoughtContext.Entry(updatedThought).State = EntityState.Modified;
            await _thoughtContext.SaveChangesAsync();
            return Ok(updatedThought);
        }
        catch
        {
            return StatusCode(StatusCodes.Status500InternalServerError);
        }
    }

    [HttpDelete("{id}")]
    public async Task<ActionResult<Thoughts>> Delete(int id)
    {   
        Thoughts? thoughtToDelete = await _thoughtContext.Thoughts.FindAsync(id);

        try
        {
            if(thoughtToDelete != null)
            {
                _thoughtContext.Thoughts.Remove(thoughtToDelete);
                await _thoughtContext.SaveChangesAsync();
                return NoContent();
            }
            else
            {
                return NotFound();
            }
        }
        catch(DbUpdateException)
        {
            return StatusCode(StatusCodes.Status500InternalServerError);

        }
        catch (Exception)
        {
            return StatusCode(StatusCodes.Status500InternalServerError);
        }
    }
}