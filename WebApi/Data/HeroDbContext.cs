using Microsoft.EntityFrameworkCore;
using WebApi.Models;

namespace WebApi.Data
{
    public class HeroDbContext(DbContextOptions<HeroDbContext> options) : DbContext(options)
    {
        public DbSet<Hero> Heroes => Set<Hero>();
        public DbSet<Role> Roles => Set<Role>();
    }
}
