# DB設計書

## 学籍番号

250123

## 氏名

ハサン　メヘディ

## アプリ名

Code Note Advanced 2026

---

## テーブル一覧

- notes：プログラミングノートを保存するテーブル

---

## テーブル定義

### テーブル名：notes

| カラム名 | 型 | 制約 | 内容 |
| ---- | ---- | ---- | ---- |
| id | bigint | PRIMARY KEY, AUTO_INCREMENT | ノートID |
| title | varchar(255) | NOT NULL | ノートタイトル |
| subject | varchar(100) | NOT NULL | 学習科目 |
| content | text | NOT NULL | ノート内容 |
| is_important | boolean | DEFAULT FALSE | 重要ノート |
| created_at | timestamp | DEFAULT CURRENT_TIMESTAMP | 作成日時 |
| updated_at | timestamp | DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP | 更新日時 |

---

## テーブル間の関係（ER図・外部キー）

現在は1つのテーブルのみ使用するため、外部キーはありません。

---

## schema.sql の保存先

db/schema.sql

---

## （任意）工夫した点・困った点

- シンプルなデータベース設計にした。
- CRUD（登録・編集・削除・検索）ができる構成にした。
- 将来的にログイン機能やAI機能を追加しやすいように設計した。