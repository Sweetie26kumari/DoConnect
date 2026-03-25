using DoConnect.Application.DTOs;
using System;
using System.Collections.Generic;
using System.Text;

namespace DoConnect.Application.Interfaces
{
    public interface IAnswerService
    {
        Task<string> AddAnswerAsync(CreateAnswerDto dto, int userId);
        Task<List<AnswerDto>> GetByQuestionIdAsync(int questionId);
    }
}
