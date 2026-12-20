import developerOneImage from '../../../assets/developer-1.webp'
import developerTwoImage from '../../../assets/developer-2.webp'
import developerThreeImage from '../../../assets/developer-3.webp'
import developerFourImage from '../../../assets/ui-ux-developer.webp'

type Developer = {
  name: string
  role: string
  image: string
  width: number
  height: number
  tags: string[]
  description: string
  github?: string
  linkedin?: string
}

export const developers: Developer[] = [
  { name: 'علیرضا علی‌زاده', role: 'توسعه‌دهنده ارشد', image: developerOneImage, width: 256, height: 256, tags: ['توسعه نرم‌افزار', 'کیفیت کد'], description: 'از بررسی نیازهای فنی تا پیاده‌سازی قابلیت‌های محصول؛ با تمرکز بر کدی خوانا، ساختاری منظم و راه‌حل‌هایی که امکان توسعه و بهبود داشته باشند.' },
  { name: 'علی الهی', role: 'مهندس نرم‌افزار', image: developerTwoImage, width: 256, height: 256, tags: ['مهندسی نرم‌افزار', 'توسعه محصول'], description: 'تبدیل نیازهای محصول به راه‌حل‌های نرم‌افزاری کاربردی؛ با توجه به جزئیات پیاده‌سازی، ارتباط بخش‌های سامانه و تجربه‌ای روان برای کاربران.' },
  { name: 'میلاد مهدی زاده', role: 'توسعه‌دهنده ارشد', image: developerThreeImage, width: 256, height: 267, tags: ['توسعه نرم‌افزار', 'حل مسئله'], description: 'همراه تیم در حل چالش‌های فنی و ساخت قابلیت‌های جدید؛ با تمرکز بر عملکرد محصول، نگهداری ساده‌تر و بهبود مستمر تجربه کار با نرم‌افزار.' },
  { name: 'علیرضا ریاحی', role: 'طراح UI/UX', image: developerFourImage, width: 256, height: 242, tags: ['رابط کاربری', 'تجربه کاربری'], description: 'ایجاد ارتباط میان نیاز کاربر و ظاهر محصول؛ از طراحی مسیرهای ساده و قابل‌فهم تا شکل دادن به رابط‌هایی منسجم که کار با محصول را آسان‌تر می‌کنند.' },
]
