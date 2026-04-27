import { NextResponse } from 'next/server';

export async function GET(request) {

    return NextResponse.json(
        {
            success: true,
            data: [
                { id: 1, name: '清华大学', rank: 1 },
                { id: 2, name: '北京大学', rank: 2 },
                { id: 3, name: '浙江大学', rank: 3 },
                { id: 4, name: '上海交通大学', rank: 4 },
                { id: 5, name: '复旦大学', rank: 5 },
            ],
            message: '数据来自模拟，用于开发和测试',
        }
    );

}