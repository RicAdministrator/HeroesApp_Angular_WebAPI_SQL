using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApi.Data;
using WebApi.Models;
using WebApi.Services;

namespace WebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HeroController(HeroDbContext context, ImageFileService imageFileService) : ControllerBase
    {
        private readonly HeroDbContext _context = context;
        private readonly ImageFileService _imageFileService = imageFileService;

        [HttpGet]
        public async Task<ActionResult<List<Hero>>> GetHeroes()
        {
            return Ok(await _context.Heroes
                .Include(h => h.Roles)
                .ToListAsync());
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Hero>> GetHeroById(int id)
        {
            var hero = await _context.Heroes.FindAsync(id);
            if (hero is null)
                return NotFound();

            return Ok(hero);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteHero(int id)
        {
            var hero = await _context.Heroes.FindAsync(id);
            if (hero is null)
                return NotFound();

            _imageFileService.DeleteImage(hero.ImageUrl, "heroes");

            // Remove all roles from the hero (clears join table entries)
            hero.Roles?.Clear();

            _context.Heroes.Remove(hero);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
