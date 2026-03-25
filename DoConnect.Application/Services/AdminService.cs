using DoConnect.Application.Interfaces;
using DoConnect.Domain.Entities;
using DoConnect.Infrastucture.Data;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Text;

namespace DoConnect.Application.Services
{
    public class AdminService : IAdminService
    {
        private readonly AppDbContext _context;

        public AdminService(AppDbContext context)
        {
            _context = context;
        }

        // Pending Questions
        public async Task<List<Question>> GetPendingQuestionsAsync()
        {
            return await _context.Questions
                .Where(q => !q.IsApproved)
                .Include(q => q.User)
                .ToListAsync();
        }

        // Approve Question
        public async Task<string> ApproveQuestionAsync(int id)
        {
            var question = await _context.Questions.FindAsync(id);

            if (question == null)
                throw new Exception("Question not found");

            question.IsApproved = true;
            await _context.SaveChangesAsync();

            return "Question approved";
        }

        // Pending Answers
        public async Task<List<Answer>> GetPendingAnswersAsync()
        {
            return await _context.Answers
                .Where(a => !a.IsApproved)
                .Include(a => a.User)
                .Include(a => a.Question)
                .ToListAsync();
        }

        // Approve Answer
        public async Task<string> ApproveAnswerAsync(int id)
        {
            var answer = await _context.Answers.FindAsync(id);

            if (answer == null)
                throw new Exception("Answer not found");

            answer.IsApproved = true;
            await _context.SaveChangesAsync();

            return "Answer approved";
        }

        // Delete Question
        public async Task<string> DeleteQuestionAsync(int id)
        {
            var question = await _context.Questions.FindAsync(id);

            if (question == null)
                throw new Exception("Question not found");

            _context.Questions.Remove(question);
            await _context.SaveChangesAsync();

            return "Question deleted";
        }

        // Delete Answer
        public async Task<string> DeleteAnswerAsync(int id)
        {
            var answer = await _context.Answers.FindAsync(id);

            if (answer == null)
                throw new Exception("Answer not found");

            _context.Answers.Remove(answer);
            await _context.SaveChangesAsync();

            return "Answer deleted";
        }
    }
}
