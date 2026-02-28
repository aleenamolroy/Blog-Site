using CodePulse.API.Data;
using CodePulse.API.Models.Domain;
using CodePulse.API.Repositories.Interface;
using Microsoft.EntityFrameworkCore;

namespace CodePulse.API.Repositories.Implementation
{
    public class BlogPostRepository : IBlogPostRepository
    {
        private readonly ApplicationDbContext dbContext;

        public BlogPostRepository(ApplicationDbContext dbContext)
        {
            this.dbContext = dbContext;
        }
        public async Task<BlogPost> CreateAsync(BlogPost blogPost)
        {
            await dbContext.BlogPost.AddAsync(blogPost);
            await dbContext.SaveChangesAsync();
            return blogPost;
        }

        public async Task<BlogPost?> DeleteAsync(Guid id)
        {
           var existingBlogPost= await dbContext.BlogPost.FirstOrDefaultAsync(x=>x.Id==id);

            if(existingBlogPost != null)
            {
                dbContext.BlogPost.Remove(existingBlogPost);
                await dbContext.SaveChangesAsync();
                return existingBlogPost;
            }
            return null;
        }

        public async Task<IEnumerable<BlogPost>> GetAllAsync()
        {
          return await dbContext.BlogPost.Include(x=>x.categories).ToListAsync();
        }

        public async Task<BlogPost?> GetByIdAsync(Guid id)
        {
           return await dbContext.BlogPost.Include(x => x.categories).FirstOrDefaultAsync(x => x.Id == id);
        }

        public async Task<BlogPost?> GetByUrlHandleAsync(string urlHandle)
        {
            return await dbContext.BlogPost.Include(x => x.categories).FirstOrDefaultAsync(x => x.UrlHandle == urlHandle);
        }

        public async Task<BlogPost?> UpdateByIdAsync(BlogPost blogPost)
        {

          var exisitingBlogPost= await dbContext.BlogPost.Include(x=>x.categories)
                .FirstOrDefaultAsync(x => x.Id == blogPost.Id);

            if(exisitingBlogPost == null)
            {
                return null;
            }

            //update
            dbContext.Entry(exisitingBlogPost).CurrentValues.SetValues(blogPost);

            //update categories
            exisitingBlogPost.categories = blogPost.categories;

            await dbContext.SaveChangesAsync();

            return blogPost;
        }
    }
}
