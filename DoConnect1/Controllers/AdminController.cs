using DoConnect.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace DoConnect1.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize(Roles = "Admin")]
    public class AdminController : ControllerBase
    {
        private readonly IAdminService _service;

        public AdminController(IAdminService service)
        {
            _service = service;
        }

        // Pending Questions
        [HttpGet("questions/pending")]
        public async Task<IActionResult> GetPendingQuestions()
        {
            var data = await _service.GetPendingQuestionsAsync();
            return Ok(data);
        }

        // Approve Question
        [HttpPut("questions/approve/{id}")]
        public async Task<IActionResult> ApproveQuestion(int id)
        {
            var result = await _service.ApproveQuestionAsync(id);
            return Ok(result);
        }

        // Pending Answers
        [HttpGet("answers/pending")]
        public async Task<IActionResult> GetPendingAnswers()
        {
            var data = await _service.GetPendingAnswersAsync();
            return Ok(data);
        }

        // Approve Answer
        [HttpPut("answers/approve/{id}")]
        public async Task<IActionResult> ApproveAnswer(int id)
        {
            var result = await _service.ApproveAnswerAsync(id);
            return Ok(result);
        }

        // Delete Question
        [HttpDelete("questions/{id}")]
        public async Task<IActionResult> DeleteQuestion(int id)
        {
            var result = await _service.DeleteQuestionAsync(id);
            return Ok(result);
        }

        // Delete Answer
        [HttpDelete("answers/{id}")]
        public async Task<IActionResult> DeleteAnswer(int id)
        {
            var result = await _service.DeleteAnswerAsync(id);
            return Ok(result);
        }
    }
}
