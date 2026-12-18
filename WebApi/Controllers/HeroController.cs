using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApi.Data;
using WebApi.Models;

namespace WebApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HeroController(HeroDbContext context) : ControllerBase
    {
        private readonly HeroDbContext _context = context;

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
    }
}
