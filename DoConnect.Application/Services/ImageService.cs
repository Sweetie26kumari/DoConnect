using DoConnect.Application.DTOs;
using DoConnect.Application.Interfaces;
using DoConnect.Domain.Entities;
using DoConnect.Infrastucture.Data;
using System;
using System.Collections.Generic;
using System.Text;

namespace DoConnect.Application.Services
{
    public class ImageService : IImageService
    {
        private readonly AppDbContext _context;

        public ImageService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<string> UploadImageAsync(UploadImageDto dto)
        {
            if (dto.File == null || dto.File.Length == 0)
                throw new Exception("Invalid file");

            // Create folder if not exists
            var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot/uploads");

            if (!Directory.Exists(folderPath))
                Directory.CreateDirectory(folderPath);

            // Unique file name
            var fileName = Guid.NewGuid().ToString() + Path.GetExtension(dto.File.FileName);
            var filePath = Path.Combine(folderPath, fileName);

            // Save file
            using (var stream = new FileStream(filePath, FileMode.Create))
            {
                await dto.File.CopyToAsync(stream);
            }

            // Save in DB
            var image = new Image
            {
                ImagePath = "/uploads/" + fileName,
                QuestionId = dto.QuestionId,
                AnswerId = dto.AnswerId
            };

            _context.Images.Add(image);
            await _context.SaveChangesAsync();

            return image.ImagePath;
        }
    }
}
