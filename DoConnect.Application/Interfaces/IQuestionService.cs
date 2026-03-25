using DoConnect.Application.DTOs;
using System;
using System.Collections.Generic;
using System.Text;

namespace DoConnect.Application.Interfaces
{
    public interface IQuestionService
    {
        Task<string> CreateQuestionAsync(CreateQuestionDto dto, int userId);
        Task<List<QuestionDto>> GetAllAsync();
        Task<QuestionDto> GetByIdAsync(int id);
        Task<List<QuestionDto>> SearchAsync(string query);
    }
}
