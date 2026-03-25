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
    public class AnswerController : ControllerBase
    {
        private readonly IAnswerService _service;

        public AnswerController(IAnswerService service)
        {
            _service = service; // initializing the service
        }

        // Add Answer
        [Authorize]
        [HttpPost]
        public async Task<IActionResult> Add(CreateAnswerDto dto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);

            var result = await _service.AddAnswerAsync(dto, userId);
            return Ok(result);
        }

        // Get Answers by Question
        [HttpGet("question/{questionId}")]
        public async Task<IActionResult> GetByQuestion(int questionId)
        {
            var data = await _service.GetByQuestionIdAsync(questionId);
            return Ok(data);
        }
    }
}
