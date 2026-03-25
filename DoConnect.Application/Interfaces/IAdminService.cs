using DoConnect.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace DoConnect.Application.Interfaces
{
    public interface IAdminService
    {
        Task<List<Question>> GetPendingQuestionsAsync();
        Task<string> ApproveQuestionAsync(int id);

        Task<List<Answer>> GetPendingAnswersAsync();
        Task<string> ApproveAnswerAsync(int id);

        Task<string> DeleteQuestionAsync(int id);
        Task<string> DeleteAnswerAsync(int id);
    }
}
