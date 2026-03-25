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
    public class QuestionService : IQuestionService
    {
        private readonly AppDbContext _context;

        public QuestionService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<string> CreateQuestionAsync(CreateQuestionDto dto, int userId)
        {
            var question = new Question
            {
                Title = dto.Title,
                Description = dto.Description,
                UserId = userId,
                IsApproved = false // admin approval required
            };

            _context.Questions.Add(question);
            await _context.SaveChangesAsync();

            return "Question submitted for approval";
        }

        public async Task<List<QuestionDto>> GetAllAsync()
        {
            return await _context.Questions
                .Where(q => q.IsApproved)
                .Include(q => q.User)
                .Select(q => new QuestionDto
                {
                    Id = q.Id,
                    Title = q.Title,
                    Description = q.Description,
                    Username = q.User.Username,
                    CreatedDate = q.CreatedDate
                })
                .ToListAsync();
        }

        public async Task<QuestionDto> GetByIdAsync(int id)
        {
            var q = await _context.Questions
                .Include(x => x.User)
                .FirstOrDefaultAsync(x => x.Id == id && x.IsApproved);

            if (q == null) throw new Exception("Question not found");

            return new QuestionDto
            {
                Id = q.Id,
                Title = q.Title,
                Description = q.Description,
                Username = q.User.Username,
                CreatedDate = q.CreatedDate
            };
        }

        public async Task<List<QuestionDto>> SearchAsync(string query)
        {
            return await _context.Questions
                .Where(q => q.IsApproved &&
                       (q.Title.Contains(query) || q.Description.Contains(query)))
                .Include(q => q.User)
                .Select(q => new QuestionDto
                {
                    Id = q.Id,
                    Title = q.Title,
                    Description = q.Description,
                    Username = q.User.Username,
                    CreatedDate = q.CreatedDate
                })
                .ToListAsync();
        }
    }
}
