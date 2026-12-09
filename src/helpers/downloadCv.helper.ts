import { buildPdf } from './';
import { cvContent } from '../content';
import { CVFormat } from '../types';

/**
 * Used to download the CV in a given format
 * using a temporary link to the file
 *
 * @param format The CV file format
 */
const downloadCv = async (format: CVFormat): Promise<void> => {
  // Build the file download URL
  // based on the file format
  const url = (format === 'pdf')
    ? await buildPdf(cvContent)
    : `data:text/markdown;charset=utf-8,${encodeURIComponent(cvContent)}`;

  // Create a temporary link to the
  // file so it can be downloaded
  const link = document.createElement('a');

  link.href = url;
  link.download = `Liam Hales CV.${format}`;
  link.click();
};

export default downloadCv;
