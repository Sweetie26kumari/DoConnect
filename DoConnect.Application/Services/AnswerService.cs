using DoConnect.Application.DTOs;
using DoConnect.Application.Interfaces;
using DoConnect.Domain.Entities;
using DoConnect.Infrastucture.Data;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Text;

namespace DoConnect.Application.Services
{
    public class AnswerService : IAnswerService
    {
        private readonly AppDbContext _context;

        public AnswerService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<string> AddAnswerAsync(CreateAnswerDto dto, int userId)
        {
            // Check question exists
            var questionExists = await _context.Questions
                .AnyAsync(q => q.Id == dto.QuestionId);

            if (!questionExists)
                throw new Exception("Question not found");

            var answer = new Answer
            {
                QuestionId = dto.QuestionId,
                AnswerText = dto.AnswerText,
                UserId = userId,
                IsApproved = false // admin approval required
            };

            _context.Answers.Add(answer);
            await _context.SaveChangesAsync();

            return "Answer submitted for approval";
        }

        public async Task<List<AnswerDto>> GetByQuestionIdAsync(int questionId)
        {
            return await _context.Answers
                .Where(a => a.QuestionId == questionId && a.IsApproved)
                .Include(a => a.User)
                .Select(a => new AnswerDto
                {
                    Id = a.Id,
                    AnswerText = a.AnswerText,
                    Username = a.User.Username,
                    CreatedDate = a.CreatedDate
                })
                .ToListAsync();
        }
    }
}
