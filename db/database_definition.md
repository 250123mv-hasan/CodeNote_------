# Code Note Advanced 2026 Database Definition

## アプリ名

Code Note Advanced 2026

---

## テーブル一覧

| テーブル名 | 説明 |
|------------|------|
| notes | Programming Notes |

---

## notes

| カラム名 | 型 | 制約 | 内容 |
|-----------|-------------|-----------------------------|----------------|
| id | bigint | PRIMARY KEY, AUTO_INCREMENT | Note ID |
| title | varchar(255) | NOT NULL | Note Title |
| subject | varchar(100) | NOT NULL | Programming Subject |
| content | text | NOT NULL | Note Content |
| is_important | boolean | DEFAULT FALSE | Important Note |
| created_at | timestamp | DEFAULT CURRENT_TIMESTAMP | Created Date |
| updated_at | timestamp | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | Updated Date |

---

## テーブル間の関係

現在は1つのテーブルのみ使用するため、外部キーはありません。