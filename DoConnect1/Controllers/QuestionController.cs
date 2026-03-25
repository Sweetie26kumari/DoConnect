using DoConnect.Application.DTOs;
using DoConnect.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace DoConnect1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class QuestionController : ControllerBase
    {
        private readonly IQuestionService _service;

        public QuestionController(IQuestionService service)
        {
            _service = service;
        }

        // Create Question (Authorized)
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Create(CreateQuestionDto dto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);

            var result = await _service.CreateQuestionAsync(dto, userId);
            return Ok(new
            {
                success = true,
                message = "Question submitted for approval",
                data = result
            });
        }

        // Public - Get all approved
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var data = await _service.GetAllAsync();
            return Ok(data);
        }

        // Public - Get by id
        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var data = await _service.GetByIdAsync(id);
            return Ok(data);
        }

        // Search
        [HttpGet("search")]
        public async Task<IActionResult> Search(string query)
        {
            var data = await _service.SearchAsync(query);
            return Ok(data);
        }
    }
}
