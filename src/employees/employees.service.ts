import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class EmployeesService {
  async readFileContent(file: Express.Multer.File) {
    if(!file)
    {
        throw new BadRequestException('File not uploaded')
    }
    const readFileContent = JSON.parse(file.buffer.toString('utf-8'));
    const groupName: { [key: string]: string[] } = {};
    try {
      // read file content to re-format data
      readFileContent.forEach((item: { [key: string]: string }) => {
        const [fileName, employeeName] = Object.entries(item)[0];

        // IF not found, add new employee name with empty array
        if (!groupName[employeeName]) {
          groupName[employeeName] = [];
        }
        groupName[employeeName].push(fileName);
      });
      // convert tobject into array, and sort it according to the employee`s files length
      const result = Object.entries(groupName)
        .map(([employeeName, fileName]) => ({
          [employeeName]: fileName,
        }))
        .sort((a, b) => {
          const valueA = Object.values(a)[0];
          const valueB = Object.values(b)[0];
          return valueB.length - valueA.length;
        });        
      return JSON.stringify(result);
    } catch (error) {
      throw new Error(error);
    }
  }
}
