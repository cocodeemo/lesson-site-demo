import { redirect } from 'next/navigation';

// 根路径直接跳到课程首页
export default function Home() {
  redirect('/ai-llm');
}
