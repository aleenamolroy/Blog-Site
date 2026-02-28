using CodePulse.API.Models.Domain;
using CodePulse.API.Models.DTO;
using CodePulse.API.Repositories.Implementation;
using CodePulse.API.Repositories.Interface;
using Microsoft.AspNetCore.Mvc;

namespace CodePulse.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BlogPostController : ControllerBase
    {
        private readonly IBlogPostRepository blogPostRepository;
        private readonly ICategoryRepository categoryRepository;

        public BlogPostController(IBlogPostRepository blogPostRepository,
            ICategoryRepository categoryRepository)
        {
            this.blogPostRepository = blogPostRepository;
            this.categoryRepository = categoryRepository;
        }
        //POST: {apiBaseurl}/api/blogposts
        [HttpPost]
        public async Task<IActionResult> CreateBlogPost([FromBody] CreateBlogPostRequestDto request)
        {
            //conver DTO to Domain model
            var blogPost = new BlogPost
            {
                Author = request.Author,
                Content = request.Content,
                FeaturedUrl = request.FeaturedUrl,
                isvisible = request.isvisible,
                PublisheDate = request.PublisheDate,
                ShortDescription = request.ShortDescription,
                Title = request.Title,
                UrlHandle = request.UrlHandle,
                categories = new List<Category>()
            };
            foreach (var categoryGuid in request.Categories)
            {
                var existingCategory = await categoryRepository.GetById(categoryGuid);
                if (existingCategory != null)
                {
                    blogPost.categories.Add(existingCategory);
                }
            }
            blogPost = await blogPostRepository.CreateAsync(blogPost);
            // Convert Domain model to DTO
            var response = new BlogPostDto()
            {
                Id = blogPost.Id,
                Author = blogPost.Author,
                Content = blogPost.Content,
                FeaturedUrl = blogPost.FeaturedUrl,
                isvisible = blogPost.isvisible,
                PublisheDate = blogPost.PublisheDate,
                ShortDescription = blogPost.ShortDescription,
                Title = blogPost.Title,
                UrlHandle = blogPost.UrlHandle,
                Categories = blogPost.categories.Select(x => new CategoryDto
                {
                    Id = x.Id,
                    Name = x.Name,
                    UrlHandle = x.UrlHandle
                }).ToList()

            };
            return Ok(response);
        }


        //GET: {apiBaseurl}/api/blogpost

        [HttpGet]
        public async Task<IActionResult> GetAllBlogPosts()
        {
            var blogPosts = await blogPostRepository.GetAllAsync();
            //conver domain model to dto
            var response = new List<BlogPostDto>();
            foreach (var blogPost in blogPosts)
            {
                response.Add(new BlogPostDto
                {
                    Id = blogPost.Id,
                    Author = blogPost.Author,
                    Content = blogPost.Content,
                    FeaturedUrl = blogPost.FeaturedUrl,
                    isvisible = blogPost.isvisible,
                    PublisheDate = blogPost.PublisheDate,
                    ShortDescription = blogPost.ShortDescription,
                    Title = blogPost.Title,
                    UrlHandle = blogPost.UrlHandle,
                    Categories = blogPost.categories.Select(x => new CategoryDto
                    {
                        Id = x.Id,
                        Name = x.Name,
                        UrlHandle = x.UrlHandle
                    }).ToList()
                });
            }
            return Ok(response);
        }

        //GET: {apiBaseurl}/api/blogpost/{id}
        [HttpGet]
        [Route ("{id:Guid}")]
        public async Task<IActionResult> GetBlogPostById([FromRoute] Guid id)
        {
           var blogPost= await blogPostRepository.GetByIdAsync(id);
            if (blogPost is null)
            {
                return NotFound();
            }
            var response = new BlogPostDto()
            {
                Id = blogPost.Id,
                Author = blogPost.Author,
                Content = blogPost.Content,
                FeaturedUrl = blogPost.FeaturedUrl,
                isvisible = blogPost.isvisible,
                PublisheDate = blogPost.PublisheDate,
                ShortDescription = blogPost.ShortDescription,
                Title = blogPost.Title,
                UrlHandle = blogPost.UrlHandle,
                Categories = blogPost.categories.Select(x => new CategoryDto
                {
                    Id = x.Id,
                    Name = x.Name,
                    UrlHandle = x.UrlHandle
                }).ToList()

            };
            return Ok(response);
        
    }

        //GET: {apiBaseurl}/api/blogpost/{urlhandle}
        [HttpGet]
        [Route("{urlHandle}")]
        public async Task<IActionResult> GetBlogPostByUrlHandle([FromRoute] string urlHandle)
        {
          var blogPost=  await blogPostRepository.GetByUrlHandleAsync(urlHandle);
            if (blogPost is null)
            {
                return NotFound();
            }
            var response = new BlogPostDto()
            {
                Id = blogPost.Id,
                Author = blogPost.Author,
                Content = blogPost.Content,
                FeaturedUrl = blogPost.FeaturedUrl,
                isvisible = blogPost.isvisible,
                PublisheDate = blogPost.PublisheDate,
                ShortDescription = blogPost.ShortDescription,
                Title = blogPost.Title,
                UrlHandle = blogPost.UrlHandle,
                Categories = blogPost.categories.Select(x => new CategoryDto
                {
                    Id = x.Id,
                    Name = x.Name,
                    UrlHandle = x.UrlHandle
                }).ToList()

            };
            return Ok(response);
        }

        //PUT: {apiBaseurl}/api/blogpost/{id}
        [HttpPut]
        [Route ("{id:Guid}")]
        public async Task<IActionResult> UpdateBlogPostById([FromRoute] Guid id,UpdateBlogPostRequestDto request)
        {
            //convert DTO to Domain Model
            var blogPost = new BlogPost
            {
                Id=id,
                Author = request.Author,
                Content = request.Content,
                FeaturedUrl = request.FeaturedUrl,
                isvisible = request.isvisible,
                PublisheDate = request.PublisheDate,
                ShortDescription = request.ShortDescription,
                Title = request.Title,
                UrlHandle = request.UrlHandle,
                categories = new List<Category>()
            };
            //Foreach
            foreach (var categoryGuid in request.Categories)
            {
               var existingcategory = await categoryRepository.GetById(categoryGuid);
                if(existingcategory != null)
                {
                    blogPost.categories.Add(existingcategory);
                }
            }

            //call Repository to update BlogPost Domain model
           var updatedBlogPost= await blogPostRepository.UpdateByIdAsync(blogPost);

            if(updatedBlogPost == null)
            {
                return NotFound();
            }

            var response = new BlogPostDto
            {
                Id = blogPost.Id,
                Author = request.Author,
                Content = request.Content,
                FeaturedUrl = request.FeaturedUrl,
                isvisible = request.isvisible,
                PublisheDate = request.PublisheDate,
                ShortDescription = request.ShortDescription,
                Title = request.Title,
                UrlHandle = request.UrlHandle,
                Categories = blogPost.categories.Select(x => new CategoryDto
                {
                    Id = x.Id,
                    Name = x.Name,
                    UrlHandle = x.UrlHandle,
                }).ToList()
            };
            return Ok(response);
        }

        //DELETE {apiBaseUrl}:/api/blogposts/{id}
        [HttpDelete]
        [Route("{id:Guid}")]
        public async Task<IActionResult> DeleteBlogPost([FromRoute] Guid id)
        {
          var deleteBlogPost =  await blogPostRepository.DeleteAsync(id);
            if(deleteBlogPost == null)
            {
                return NotFound();
            }
            var response = new BlogPost()
            {
                Id = deleteBlogPost.Id,
                Author=deleteBlogPost.Author,
                Content=deleteBlogPost.Content,
                FeaturedUrl=deleteBlogPost.FeaturedUrl,
                isvisible=deleteBlogPost.isvisible,
                PublisheDate = deleteBlogPost.PublisheDate,
                ShortDescription = deleteBlogPost.ShortDescription,
                Title= deleteBlogPost.Title,
                UrlHandle= deleteBlogPost.UrlHandle,
            };
            return Ok(response);
        }
    }

}
