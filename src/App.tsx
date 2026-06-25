import { useState } from 'react';

const SECTIONS = [
  { id: 'overview', label: "Overview & Architect's Review" },
  { id: 'business-workflow', label: '1. Business Workflow' },
  { id: 'functional-workflow', label: '2. Functional Workflow' },
  { id: 'decision-tree', label: '3. Decision Tree' },
  { id: 'user-journey', label: '4. User Journey' },
  { id: 'wireframes', label: '5. UI Wireframes' },
  { id: 'navigation', label: '6. Screen Navigation' },
  { id: 'relationship', label: '7. Relationship Diagram' },
  { id: 'module-impact', label: '8. Module Impact' },
  { id: 'flowchart', label: '9. Flowchart (Mermaid)' },
  { id: 'sequence', label: '10. Sequence Diagram' },
  { id: 'state', label: '11. State Diagram' },
  { id: 'edge-cases', label: '12. Edge Cases' },
  { id: 'impact-analysis', label: '13. Impact Analysis' },
  { id: 'ux-recommendations', label: '14. UX Recommendations' },
];

const tag = (label, color) => {
  const colors = {
    red: { bg: '#FCEBEB', text: '#A32D2D', border: '#F7C1C1' },
    amber: { bg: '#FAEEDA', text: '#854F0B', border: '#FAC775' },
    green: { bg: '#EAF3DE', text: '#3B6D11', border: '#C0DD97' },
    blue: { bg: '#E6F1FB', text: '#185FA5', border: '#B5D4F4' },
    purple: { bg: '#EEEDFE', text: '#534AB7', border: '#CECBF6' },
    teal: { bg: '#E1F5EE', text: '#0F6E56', border: '#9FE1CB' },
    coral: { bg: '#FAECE7', text: '#993C1D', border: '#F5C4B3' },
    gray: { bg: '#F1EFE8', text: '#5F5E5A', border: '#D3D1C7' },
  };
  const c = colors[color] || colors.gray;
  return (
    <span
      style={{
        background: c.bg,
        color: c.text,
        border: `0.5px solid ${c.border}`,
        borderRadius: 6,
        padding: '2px 8px',
        fontSize: 12,
        fontWeight: 500,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </span>
  );
};

const Card = ({ children, style }) => (
  <div
    style={{
      background: 'var(--color-background-primary)',
      border: '0.5px solid var(--color-border-tertiary)',
      borderRadius: 12,
      padding: '1rem 1.25rem',
      marginBottom: 16,
      ...style,
    }}
  >
    {children}
  </div>
);

const SectionTitle = ({ title, subtitle }) => (
  <div style={{ marginBottom: 20 }}>
    <h2
      style={{
        fontSize: 18,
        fontWeight: 500,
        margin: 0,
        color: 'var(--color-text-primary)',
      }}
    >
      {title}
    </h2>
    {subtitle && (
      <p
        style={{
          fontSize: 14,
          color: 'var(--color-text-secondary)',
          margin: '4px 0 0',
        }}
      >
        {subtitle}
      </p>
    )}
  </div>
);

const Step = ({ number, title, children, color = 'purple' }) => {
  const colors = {
    purple: '#EEEDFE',
    teal: '#E1F5EE',
    amber: '#FAEEDA',
    coral: '#FAECE7',
    blue: '#E6F1FB',
    red: '#FCEBEB',
  };
  return (
    <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
      <div
        style={{
          minWidth: 28,
          height: 28,
          borderRadius: '50%',
          background: colors[color] || colors.purple,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 13,
          fontWeight: 500,
          color: 'var(--color-text-primary)',
          flexShrink: 0,
        }}
      >
        {number}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>
          {title}
        </div>
        {children && (
          <div
            style={{
              fontSize: 13,
              color: 'var(--color-text-secondary)',
              lineHeight: 1.6,
            }}
          >
            {children}
          </div>
        )}
      </div>
    </div>
  );
};

const Rule = ({ label, children, type = 'info' }) => {
  const styles = {
    info: { bg: '#E6F1FB', border: '#185FA5', text: '#0C447C' },
    warn: { bg: '#FAEEDA', border: '#854F0B', text: '#633806' },
    danger: { bg: '#FCEBEB', border: '#A32D2D', text: '#791F1F' },
    success: { bg: '#EAF3DE', border: '#3B6D11', text: '#27500A' },
  };
  const s = styles[type];
  return (
    <div
      style={{
        background: s.bg,
        borderLeft: `3px solid ${s.border}`,
        borderRadius: '0 6px 6px 0',
        padding: '8px 12px',
        marginBottom: 10,
      }}
    >
      {label && (
        <div
          style={{
            fontSize: 12,
            fontWeight: 500,
            color: s.text,
            marginBottom: 2,
          }}
        >
          {label}
        </div>
      )}
      <div style={{ fontSize: 13, color: s.text, lineHeight: 1.6 }}>
        {children}
      </div>
    </div>
  );
};

const Table = ({ headers, rows }) => (
  <div style={{ overflowX: 'auto', marginBottom: 12 }}>
    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
      <thead>
        <tr>
          {headers.map((h, i) => (
            <th
              key={i}
              style={{
                textAlign: 'left',
                padding: '8px 12px',
                borderBottom: '1px solid var(--color-border-tertiary)',
                fontWeight: 500,
                fontSize: 12,
                color: 'var(--color-text-secondary)',
                whiteSpace: 'nowrap',
              }}
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr
            key={i}
            style={{
              background:
                i % 2 === 0
                  ? 'transparent'
                  : 'var(--color-background-secondary)',
            }}
          >
            {row.map((cell, j) => (
              <td
                key={j}
                style={{
                  padding: '8px 12px',
                  borderBottom: '0.5px solid var(--color-border-tertiary)',
                  color: 'var(--color-text-primary)',
                  lineHeight: 1.5,
                  verticalAlign: 'top',
                }}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const Wireframe = ({ title, children }) => (
  <Card>
    <div
      style={{
        fontSize: 13,
        fontWeight: 500,
        marginBottom: 8,
        color: 'var(--color-text-secondary)',
      }}
    >
      {title}
    </div>
    <pre
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        lineHeight: 1.5,
        color: 'var(--color-text-primary)',
        overflowX: 'auto',
        margin: 0,
        padding: '12px',
        background: 'var(--color-background-secondary)',
        borderRadius: 8,
        whiteSpace: 'pre',
      }}
    >
      {children}
    </pre>
  </Card>
);

const MermaidCode = ({ code }) => (
  <pre
    style={{
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      lineHeight: 1.6,
      color: 'var(--color-text-primary)',
      overflowX: 'auto',
      margin: 0,
      padding: '16px',
      background: 'var(--color-background-secondary)',
      borderRadius: 8,
      whiteSpace: 'pre',
    }}
  >
    {code}
  </pre>
);

// ===================== SECTION CONTENT =====================

function OverviewSection() {
  return (
    <div>
      <SectionTitle
        title="Architect's Review & Challenge"
        subtitle="Before implementation — gaps, risks, and recommended enhancements"
      />

      <Rule
        type="warn"
        label="Architect's Finding #1 — Missing Approval Workflow"
      >
        The original requirement has no approval layer. In a multi-tenant ERP
        serving thousands of institutions, a course transfer with financial
        implications should require at minimum a two-level approval: HOD /
        Department Head → Finance Controller. Without this, any operator can
        silently transfer a student, move fee ledgers, and generate new fee
        structures without oversight.
      </Rule>
      <Rule
        type="warn"
        label="Architect's Finding #2 — No Transfer Request State Machine"
      >
        The requirement treats transfer as an atomic action. Enterprise ERPs
        require a Transfer Request lifecycle: Initiated → Pending Approval →
        Approved / Rejected → Executed → Completed. This enables partial
        rollback, audit queries, approval tracking, and SLA enforcement.
      </Rule>
      <Rule
        type="warn"
        label="Architect's Finding #3 — Hostel / Transport / Library Not Addressed"
      >
        When a student transfers across academies, their hostel allocation,
        transport route, and library membership are tied to the old
        academy/campus. The workflow must explicitly handle these with
        configurable auto-release or manual review flags.
      </Rule>
      <Rule
        type="warn"
        label="Architect's Finding #4 — Scholarship & Concession Not Addressed"
      >
        If a scholarship or concession is tied to a specific course/program,
        transferring the student must either (a) auto-cancel and re-evaluate for
        new course eligibility, or (b) place the scholarship in a pending review
        state — never silently carry forward.
      </Rule>
      <Rule
        type="warn"
        label="Architect's Finding #5 — Cross-Academic-Year Transfer Logic Missing"
      >
        A student transferring mid-semester vs. at year-end has entirely
        different implications for academic records. The system must check the
        current academic period and apply different rules accordingly.
      </Rule>
      <Rule
        type="danger"
        label="Architect's Finding #6 — Refund / Partial Refund Not Modeled"
      >
        When excess fee exceeds the new program's fee, the balance may need to
        be refunded — not just held in excess ledger. The financial workflow
        must explicitly model: Excess → Adjust → Refund if balance remains, with
        proper authorization.
      </Rule>
      <Rule
        type="info"
        label="Architect's Finding #7 — Duplicate Transfer Prevention"
      >
        No mechanism exists to prevent initiating a second transfer while one is
        in-progress. The system must lock the student record as "Transfer
        Pending" from initiation until completion/rejection.
      </Rule>
      <Rule
        type="success"
        label="Recommended Enhancement — Configurable Transfer Policy per Institute"
      >
        Since this is a multi-tenant SaaS, each institute should be able to
        configure: (a) whether approval is required, (b) whether cross-academy
        transfer is allowed, (c) whether auto-fee-adjustment is enabled or
        requires manual confirmation. This makes the feature universally
        applicable without hardcoding any single institute's policy.
      </Rule>

      <div style={{ marginTop: 20 }}>
        <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 12 }}>
          Recommended Transfer Lifecycle
        </h3>
        {[
          [
            'Transfer Request Initiated',
            'Operator clicks Transfer Student, selects target course',
            'purple',
          ],
          [
            'System Pre-Validation',
            'Check fee activity, academic activity, active locks, duplicate requests',
            'blue',
          ],
          [
            'Scenario Determination',
            'System auto-classifies: 1A, 1B, 2A, 2B based on activity checks',
            'teal',
          ],
          [
            'Impact Preview Generated',
            'Fee adjustment, module impacts, hostel/transport/scholarship flags shown',
            'teal',
          ],
          [
            'Level 1 Approval — HOD/Academic Head',
            'Required when academic records exist (Scenario 2)',
            'amber',
          ],
          [
            'Level 2 Approval — Finance Controller',
            'Required whenever fee ledger movement occurs',
            'amber',
          ],
          [
            'Transfer Execution',
            'Atomic execution with rollback capability on any step failure',
            'purple',
          ],
          [
            'Post-Transfer Actions',
            'Notifications dispatched, audit logged, history sealed',
            'green',
          ],
        ].map(([title, desc, color], i) => (
          <Step key={i} number={i + 1} title={title} color={color}>
            {desc}
          </Step>
        ))}
      </div>
    </div>
  );
}

function BusinessWorkflowSection() {
  return (
    <div>
      <SectionTitle
        title="1. Complete Business Workflow"
        subtitle="End-to-end from Transfer Student click to successful completion"
      />

      <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>
        Phase 1 — Initiation
      </h3>
      <Card>
        {[
          [
            'Operator navigates to Student Master → Student List',
            'User Action',
          ],
          ['Operator searches and opens the student record', 'User Action'],
          [
            'System checks: Is a transfer already in progress for this student?',
            'System Guard',
          ],
          [
            "If yes → block with message: 'A transfer request is already pending for this student.'",
            'Blocking Rule',
          ],
          [
            'System checks: Does student have Fee Transaction OR Academic Activity?',
            'System Guard',
          ],
          [
            "If yes → 'Edit Student' course field is locked with a message guiding user to Transfer Student action",
            'Blocking Rule',
          ],
          ['Operator clicks Action Menu → Transfer Student', 'User Action'],
          [
            'System generates Transfer Request ID (e.g. TRF-2024-00341)',
            'System Action',
          ],
          ['Transfer request status set to: Draft', 'State Change'],
        ].map(([text, badge], i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              padding: '6px 0',
              borderBottom:
                i < 8 ? '0.5px solid var(--color-border-tertiary)' : 'none',
              gap: 8,
            }}
          >
            <span
              style={{
                fontSize: 13,
                color: 'var(--color-text-primary)',
                lineHeight: 1.5,
              }}
            >
              {i + 1}. {text}
            </span>
            {tag(
              badge,
              badge === 'Blocking Rule'
                ? 'red'
                : badge === 'System Guard'
                ? 'amber'
                : badge === 'System Action'
                ? 'blue'
                : badge === 'State Change'
                ? 'purple'
                : 'gray'
            )}
          </div>
        ))}
      </Card>

      <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>
        Phase 2 — Pre-Transfer Validation
      </h3>
      <Card>
        <Table
          headers={['Check', 'Pass Condition', 'Fail Action']}
          rows={[
            [
              'Student Active Status',
              'Student must be Active',
              'Block — inactive students cannot transfer',
            ],
            [
              'Duplicate Transfer Lock',
              'No pending transfer request exists',
              'Block — show existing TRF ID',
            ],
            [
              'Course Availability',
              'Target course must be active in target academy',
              'Block — course not available',
            ],
            [
              'Seat Availability',
              'Target course must have available seats',
              'Warn — proceed with override if authorized',
            ],
            [
              'Academic Year Validity',
              'Transfer must be within valid academic year window',
              'Warn — cross-year transfer requires approval',
            ],
            [
              'Fee Period Validity',
              'Target course must have an active fee structure',
              'Block — fee structure missing',
            ],
            [
              'Duplicate Admission Prevention',
              'Student not already admitted to target course',
              'Block — already enrolled',
            ],
          ]}
        />
      </Card>

      <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>
        Phase 3 — Scenario Classification
      </h3>
      <Card>
        <Rule
          type="info"
          label="Scenario 1A — Same Academy, No Academic Activity"
        >
          Fee paid but no attendance/marks/exam activity. Same academy. Student
          UID retained. Course/program updated in-place. Old fee structure
          deactivated. New fee structure applied. Paid amount posted to Excess
          Fee Ledger. Excess auto-adjusted against new structure dues. Approval:
          Finance Controller only.
        </Rule>
        <Rule
          type="info"
          label="Scenario 1B — Different Academy, No Academic Activity"
        >
          Fee paid but no academic activity. Academy changes. Student UID
          retained. Academy field updated. Old fee structure deactivated. New
          fee structure applied. Excess adjusted. Hostel/transport/library must
          be reviewed. Approval: Finance Controller + Academic Head of source
          academy.
        </Rule>
        <Rule
          type="warn"
          label="Scenario 2A — Same Academy, Academic Activity Exists"
        >
          Any attendance/marks/exam/IA exists. Same academy. Old student record
          SEALED — no modifications. New academic journey created under same
          UID. Transfer Mapping record created linking old + new journey.
          Approval: HOD → Academic Head → Finance Controller.
        </Rule>
        <Rule
          type="danger"
          label="Scenario 2B — Different Academy, Academic Activity Exists"
        >
          Most complex scenario. Academic activity exists. Cross-academy move.
          All of Scenario 2A rules apply PLUS: Academy transfer rules apply.
          Inter-academy data access must be configured. Three-level approval
          mandatory. Hostel/transport/library explicit disposition required.
        </Rule>
      </Card>

      <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>
        Phase 4 — Impact Preview & Approval
      </h3>
      <Card>
        {[
          'System generates Transfer Impact Summary: fee delta, module impacts, scholarship flags',
          'Operator reviews and submits Transfer Request for approval',
          'Level 1 Approver (HOD/Academic Head) receives in-app + email notification',
          'Approver can: Approve, Reject (with mandatory reason), or Request Clarification',
          'On Reject: operator notified, transfer request moves to Rejected state, student record unlocked',
          'On Approval (L1 for Scenario 2): Finance Controller receives L2 approval notification',
          'Finance Controller reviews fee adjustment summary and approves/rejects',
          'Full approval chain completed → status moves to Approved, ready for execution',
        ].map((text, i) => (
          <Step
            key={i}
            number={i + 1}
            title={text}
            color={i < 3 ? 'teal' : i < 6 ? 'amber' : 'green'}
          />
        ))}
      </Card>

      <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>
        Phase 5 — Transfer Execution
      </h3>
      <Rule type="danger" label="Atomicity Requirement">
        Transfer execution must be atomic. All module updates occur within a
        single transaction. If any module update fails, the entire transfer
        rolls back, the student record is restored, and an error is logged for
        investigation.
      </Rule>
      <Card>
        <Table
          headers={['Step', 'Module', 'Action', 'Rollback']}
          rows={[
            [
              '1',
              'Student Master',
              'Update course/program (or seal + link new journey)',
              'Restore original record',
            ],
            [
              '2',
              'Admission',
              'Update or create new admission record',
              'Restore original',
            ],
            [
              '3',
              'Fee Management',
              'Deactivate old structure, apply new, post excess to ledger',
              'Reverse all fee entries',
            ],
            [
              '4',
              'Finance Ledger',
              'Post transfer adjustment journal entry',
              'Reverse journal',
            ],
            [
              '5',
              'Hostel (if allocated)',
              'Flag for review or auto-release per policy',
              'Restore allocation',
            ],
            [
              '6',
              'Transport (if allocated)',
              'Flag for review or auto-release',
              'Restore allocation',
            ],
            [
              '7',
              'Academic Module',
              'Seal old journey records (Scenario 2), link new',
              'Unseal records',
            ],
            [
              '8',
              'Transfer Record',
              'Create permanent Transfer Mapping record',
              'Delete mapping',
            ],
            [
              '9',
              'Audit Log',
              'Write immutable audit trail entry',
              'Cannot rollback — append error log',
            ],
            [
              '10',
              'Notifications',
              'Dispatch to student, parent, HOD, Finance',
              'Cannot rollback — send correction notice',
            ],
          ]}
        />
      </Card>

      <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>
        Phase 6 — Post-Transfer
      </h3>
      <Card>
        {[
          'Transfer Request status updated to Completed',
          'Student record shows Transfer History badge with TRF ID link',
          'Old academic journey remains fully accessible via Transfer History tab',
          'New Fee Dues generated and student/parent notified',
          'Reports regenerated: Strength Register, Fee Collection, Academic Reports updated',
          'Transfer appears in Monthly Transfer Register for institute',
          '30-day window: Finance team can raise Transfer Correction request if discrepancy found',
        ].map((text, i) => (
          <Step key={i} number={i + 1} title={text} color="green" />
        ))}
      </Card>
    </div>
  );
}

function FunctionalWorkflowSection() {
  const steps = [
    {
      title: 'Operator clicks Transfer Student',
      userAction:
        'Clicks Action Menu → Transfer Student on Student Detail screen',
      validation: 'Check for active transfer lock, student active status',
      logic:
        'Generate Transfer Request ID. Set status = Draft. Acquire soft lock on student record.',
      impact: 'Student record locked for edit. Transfer module initiated.',
      result: 'Transfer Initiation screen opens with student summary.',
    },
    {
      title: 'Activity Check',
      userAction: 'System runs automatically — no user input',
      validation:
        'Query: (a) Any fee receipt exists? (b) Any attendance record? (c) Any marks entry? (d) Any exam form? (e) Any IA/practical entry?',
      logic:
        'Boolean flags set: has_fee_paid, has_academic_activity. Matrix determines scenario (1A/1B/2A/2B).',
      impact: 'Determines which workflow path activates.',
      result:
        "Scenario tag displayed on screen (e.g. 'Scenario 2A — Academic records exist').",
    },
    {
      title: 'Target Course Selection',
      userAction:
        'Operator selects target Academy (if cross-academy) and target Course/Program',
      validation:
        'Course active, seats available, fee structure exists, student not already enrolled',
      logic:
        'Filter courses by active academic year. Show only eligible courses. Cross-academy courses shown only if transfer policy permits.',
      impact: 'None yet — selection only.',
      result: 'Target course confirmed. System fetches new fee structure.',
    },
    {
      title: 'Impact Analysis Generation',
      userAction: 'System generates automatically after course selection',
      validation: 'Verify fee structure integrity for new course',
      logic:
        'Calculate: Fee paid vs new fee structure. Compute excess/deficit. List affected modules. Flag scholarship/hostel/transport if applicable.',
      impact: 'Preview only — no data changed yet.',
      result: 'Transfer Impact Summary screen displayed.',
    },
    {
      title: 'Approval Routing',
      userAction: 'Operator clicks Submit for Approval',
      validation:
        'All required fields completed. Transfer summary acknowledged.',
      logic:
        'Based on scenario: Scenario 1A → Finance only. Scenario 1B → Finance + Source Academy Head. Scenario 2 → HOD → Academic Head → Finance. Notifications dispatched per approval chain.',
      impact: 'Approval workflow module activated. Status = Pending Approval.',
      result:
        "Approvers receive notification. Operator sees 'Submitted — awaiting approval'.",
    },
    {
      title: 'Approval Decision',
      userAction: 'Approver reviews summary and clicks Approve or Reject',
      validation: 'Approver must have active role, cannot approve own request',
      logic:
        'On Reject: reason mandatory. Status = Rejected. Student unlocked. Operator notified. On Approve (multi-level): next level triggered until all levels complete.',
      impact: 'Approval chain advances or terminates.',
      result:
        'Final approval: status = Approved. Transfer execution authorized.',
    },
    {
      title: 'Transfer Execution (Atomic)',
      userAction:
        'System executes automatically upon final approval (or operator-triggered in same-session flow)',
      validation:
        'Re-validate all conditions at execution time (data may have changed during approval wait)',
      logic:
        'Begin database transaction. Execute all module updates in order. Verify each step. Commit or rollback entire transaction.',
      impact: 'All modules updated in single atomic operation.',
      result: 'Transfer Completed. All records updated. Audit log written.',
    },
    {
      title: 'Notification & Audit',
      userAction: 'System automated',
      validation: 'None',
      logic:
        'Dispatch: Student (course change confirmation), Parent (if configured), HOD of target course (new student), Finance (fee adjustment summary), Institute Admin (transfer log).',
      impact: 'Notification module. Audit Logs module.',
      result: 'All stakeholders informed. Audit trail sealed.',
    },
  ];

  return (
    <div>
      <SectionTitle
        title="2. Functional Workflow"
        subtitle="Step-by-step internal breakdown with module impact analysis"
      />
      {steps.map((s, i) => (
        <Card key={i}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 12,
            }}
          >
            <div
              style={{
                minWidth: 28,
                height: 28,
                borderRadius: '50%',
                background: '#EEEDFE',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 13,
                fontWeight: 500,
              }}
            >
              {i + 1}
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 500, margin: 0 }}>
              {s.title}
            </h3>
          </div>
          <Table
            headers={['Dimension', 'Detail']}
            rows={[
              ['User Action', s.userAction],
              ['System Validation', s.validation],
              ['Business Logic', s.logic],
              ['Module Impact', s.impact],
              ['Final Result', s.result],
            ]}
          />
        </Card>
      ))}
    </div>
  );
}

function DecisionTreeSection() {
  const [expanded, setExpanded] = useState({});
  const toggle = (k) => setExpanded((p) => ({ ...p, [k]: !p[k] }));

  const Node = ({ id, label, color = 'gray', children }) => {
    const colors = {
      gray: '#F1EFE8',
      purple: '#EEEDFE',
      teal: '#E1F5EE',
      amber: '#FAEEDA',
      green: '#EAF3DE',
      red: '#FCEBEB',
      blue: '#E6F1FB',
      coral: '#FAECE7',
    };
    return (
      <div style={{ marginLeft: id === 'root' ? 0 : 20, marginBottom: 4 }}>
        <div
          onClick={() => children && toggle(id)}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            background: colors[color],
            border: '0.5px solid var(--color-border-tertiary)',
            borderRadius: 8,
            padding: '6px 12px',
            fontSize: 13,
            cursor: children ? 'pointer' : 'default',
            userSelect: 'none',
            maxWidth: '100%',
            flexWrap: 'wrap',
          }}
        >
          {children && (
            <span
              style={{ fontSize: 11, color: 'var(--color-text-secondary)' }}
            >
              {expanded[id] ? '▼' : '▶'}
            </span>
          )}
          {label}
        </div>
        {expanded[id] && children && (
          <div
            style={{
              marginLeft: 20,
              marginTop: 4,
              borderLeft: '1.5px solid var(--color-border-tertiary)',
              paddingLeft: 12,
            }}
          >
            {children}
          </div>
        )}
      </div>
    );
  };

  return (
    <div>
      <SectionTitle
        title="3. Decision Tree"
        subtitle="Tap any node to expand/collapse the decision path"
      />
      <Rule type="info">
        Click any node with ▶ to expand the full decision path for that
        scenario.
      </Rule>

      <Node id="root" label="Transfer Student initiated" color="purple">
        <Node id="active" label="Is student Active?" color="amber">
          <Node
            id="inactive"
            label="No → Block: student must be active to transfer"
            color="red"
          />
          <Node id="active2" label="Yes → continue" color="green">
            <Node
              id="lock"
              label="Is a transfer already in progress?"
              color="amber"
            >
              <Node
                id="lock-yes"
                label="Yes → Block: existing transfer TRF-XXXX is pending"
                color="red"
              />
              <Node id="lock-no" label="No → continue" color="green">
                <Node id="fee" label="Has any fee been paid?" color="blue">
                  <Node id="fee-no" label="No fee paid" color="teal">
                    <Node
                      id="fee-no-action"
                      label="Simple course edit allowed from Student Master Edit screen — no Transfer workflow needed"
                      color="green"
                    />
                  </Node>
                  <Node id="fee-yes" label="Yes — fee paid" color="amber">
                    <Node
                      id="acad"
                      label="Has any academic activity? (Attendance / Marks / Exam / IA)"
                      color="blue"
                    >
                      <Node
                        id="acad-no"
                        label="No academic activity"
                        color="teal"
                      >
                        <Node
                          id="acad-no-acad"
                          label="Same Academy?"
                          color="blue"
                        >
                          <Node
                            id="s1a"
                            label="Yes → Scenario 1A: in-place course update, fee moved to excess ledger"
                            color="green"
                          >
                            <Node
                              id="s1a-approval"
                              label="Requires: Finance Controller approval only"
                              color="amber"
                            />
                            <Node
                              id="s1a-scholarship"
                              label="Is scholarship/concession applied?"
                              color="blue"
                            >
                              <Node
                                id="s1a-sch-yes"
                                label="Yes → Flag: Scholarship Coordinator must review eligibility for new course"
                                color="coral"
                              />
                              <Node
                                id="s1a-sch-no"
                                label="No → proceed to execution"
                                color="green"
                              />
                            </Node>
                          </Node>
                          <Node
                            id="s1b"
                            label="No → Scenario 1B: cross-academy course update"
                            color="green"
                          >
                            <Node
                              id="s1b-approval"
                              label="Requires: Source Academy Head + Finance Controller approval"
                              color="amber"
                            />
                            <Node
                              id="s1b-hostel"
                              label="Is hostel allocated?"
                              color="blue"
                            >
                              <Node
                                id="s1b-hostel-yes"
                                label="Yes → Must resolve hostel: release or request cross-campus allocation"
                                color="coral"
                              />
                              <Node
                                id="s1b-hostel-no"
                                label="No → check transport"
                                color="green"
                              />
                            </Node>
                            <Node
                              id="s1b-transport"
                              label="Is transport allocated?"
                              color="blue"
                            >
                              <Node
                                id="s1b-transport-yes"
                                label="Yes → Must resolve transport route"
                                color="coral"
                              />
                              <Node
                                id="s1b-transport-no"
                                label="No → proceed"
                                color="green"
                              />
                            </Node>
                          </Node>
                        </Node>
                      </Node>
                      <Node
                        id="acad-yes"
                        label="Yes — academic activity exists"
                        color="red"
                      >
                        <Node
                          id="acad-yes-acad"
                          label="Same Academy?"
                          color="blue"
                        >
                          <Node
                            id="s2a"
                            label="Yes → Scenario 2A: Seal old record, create new academic journey"
                            color="amber"
                          >
                            <Node
                              id="s2a-approval"
                              label="Requires: HOD → Academic Head → Finance Controller (3-level)"
                              color="red"
                            />
                            <Node
                              id="s2a-exam"
                              label="Is student registered for upcoming exam?"
                              color="blue"
                            >
                              <Node
                                id="s2a-exam-yes"
                                label="Yes → Block until exam de-registration is completed OR override with Principal authorization"
                                color="red"
                              />
                              <Node
                                id="s2a-exam-no"
                                label="No → proceed"
                                color="green"
                              />
                            </Node>
                            <Node
                              id="s2a-hostel"
                              label="Hostel/transport/library checks same as 1B"
                              color="amber"
                            />
                          </Node>
                          <Node
                            id="s2b"
                            label="No → Scenario 2B: Most complex — cross-academy with academic history"
                            color="red"
                          >
                            <Node
                              id="s2b-approval"
                              label="Requires: 3-level approval + Principal sign-off"
                              color="red"
                            />
                            <Node
                              id="s2b-all"
                              label="All checks from 2A + all cross-academy checks from 1B apply"
                              color="amber"
                            />
                            <Node
                              id="s2b-semester"
                              label="Semester/batch alignment must be verified manually"
                              color="coral"
                            />
                          </Node>
                        </Node>
                      </Node>
                    </Node>
                  </Node>
                </Node>
              </Node>
            </Node>
          </Node>
        </Node>
      </Node>
    </div>
  );
}

function UserJourneySection() {
  const steps = [
    {
      role: 'Operator',
      screen: 'Student List',
      action: 'Searches for student by UID/name',
      validation: 'Student found and active',
      result: 'Student record opened',
    },
    {
      role: 'Operator',
      screen: 'Student Detail',
      action: 'Reviews student summary, opens Action Menu',
      validation: 'No active transfer pending',
      result: 'Action menu visible with Transfer Student option',
    },
    {
      role: 'Operator',
      screen: 'Action Menu',
      action: 'Clicks Transfer Student',
      validation: 'System checks locks and fee/academic activity',
      result: 'Transfer wizard opens. Scenario label shown.',
    },
    {
      role: 'Operator',
      screen: 'Course Selection',
      action: 'Selects target academy (if cross) and course/program',
      validation: 'Course active, seats available, fee structure present',
      result: 'Target course confirmed',
    },
    {
      role: 'Operator',
      screen: 'Impact Preview',
      action: 'Reviews: fee adjustment, module impacts, flags',
      validation: 'Operator must acknowledge each flag section',
      result: 'Transfer summary finalized',
    },
    {
      role: 'Operator',
      screen: 'Reason & Notes',
      action: 'Enters transfer reason (mandatory), optional notes',
      validation:
        'Reason must be selected from list. Additional note optional.',
      result: 'Transfer request ready for submission',
    },
    {
      role: 'Operator',
      screen: 'Submit Confirmation',
      action: 'Reviews final summary and clicks Submit for Approval',
      validation: 'All acknowledgements completed',
      result:
        'Transfer request submitted. TRF ID generated. Status = Pending Approval.',
    },
    {
      role: 'HOD / Academic Head',
      screen: 'Approval Inbox',
      action:
        'Receives notification. Opens Transfer Request. Reviews. Approves or Rejects.',
      validation: 'Approver cannot approve own request',
      result: 'L1 Approval granted or rejected',
    },
    {
      role: 'Finance Controller',
      screen: 'Approval Inbox',
      action: 'Reviews fee adjustment summary. Approves or Rejects.',
      validation: 'Fee recalculation accuracy check',
      result: 'Final approval granted',
    },
    {
      role: 'System',
      screen: 'Background Execution',
      action: 'Executes transfer atomically across all modules',
      validation: 'Re-validate all conditions at execution time',
      result: 'All records updated',
    },
    {
      role: 'Operator',
      screen: 'Success Screen',
      action: 'Views transfer completion summary',
      validation: 'N/A',
      result: 'Transfer complete. New TRF history entry visible.',
    },
    {
      role: 'Student / Parent',
      screen: 'Notification',
      action: 'Receives course transfer confirmation with new fee schedule',
      validation: 'N/A',
      result: 'Informed of new enrollment details',
    },
  ];

  return (
    <div>
      <SectionTitle
        title="4. Complete User Journey"
        subtitle="End-to-end journey from operator perspective with all stakeholders"
      />
      {steps.map((s, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            gap: 12,
            marginBottom: 12,
            alignItems: 'flex-start',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background:
                  s.role === 'System'
                    ? '#E1F5EE'
                    : s.role.includes('HOD') || s.role.includes('Finance')
                    ? '#FAEEDA'
                    : s.role === 'Student / Parent'
                    ? '#E6F1FB'
                    : '#EEEDFE',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              {i + 1}
            </div>
            {i < steps.length - 1 && (
              <div
                style={{
                  width: 1.5,
                  height: 20,
                  background: 'var(--color-border-tertiary)',
                  margin: '4px 0',
                }}
              />
            )}
          </div>
          <Card style={{ flex: 1, marginBottom: 0 }}>
            <div
              style={{
                display: 'flex',
                gap: 8,
                flexWrap: 'wrap',
                marginBottom: 8,
              }}
            >
              {tag(
                s.role,
                s.role === 'System'
                  ? 'teal'
                  : s.role.includes('HOD') || s.role.includes('Finance')
                  ? 'amber'
                  : s.role === 'Student / Parent'
                  ? 'blue'
                  : 'purple'
              )}
              {tag(s.screen, 'gray')}
            </div>
            <div style={{ fontSize: 13, marginBottom: 4 }}>
              <strong style={{ fontWeight: 500 }}>Action:</strong> {s.action}
            </div>
            <div
              style={{
                fontSize: 13,
                marginBottom: 4,
                color: 'var(--color-text-secondary)',
              }}
            >
              <strong style={{ fontWeight: 500 }}>Validation:</strong>{' '}
              {s.validation}
            </div>
            <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
              <strong style={{ fontWeight: 500 }}>Result:</strong> {s.result}
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
}

function WireframesSection() {
  return (
    <div>
      <SectionTitle
        title="5. UI Wireframes"
        subtitle="Low-fidelity ASCII wireframes for all screens in the transfer workflow"
      />

      <Wireframe title="Screen 1 — Student Detail with Action Menu">
        {`┌─────────────────────────────────────────────────────────────────┐
│  Student Detail                                    [◀ Back]      │
├──────────────────────────────────┬──────────────────────────────┤
│  Rahul Sharma  UID: STU-2024-0041│  [Edit Student ▾]  [⋯ More] │
│  B.Com — Sem 3  |  Commerce Acad.│                               │
│  Status: Active                  │  ┌─────────────────────────┐ │
│  Admitted: 12 Aug 2023           │  │  Action Menu             │ │
├──────────────────────────────────┤  ├─────────────────────────┤ │
│  [Profile][Fees][Attendance]     │  │  ▸ Transfer Student      │ │
│  [Marks][Exam][Hostel][History]  │  │  ─────────────────────   │ │
├──────────────────────────────────┤  │  Promote Student         │ │
│  ⚠ Course edit locked            │  │  Issue TC                │ │
│  Fee transactions exist.         │  │  Mark Inactive           │ │
│  Use Transfer Student to change  │  │  Generate ID Card        │ │
│  the course/program.             │  └─────────────────────────┘ │
└──────────────────────────────────┴──────────────────────────────┘`}
      </Wireframe>

      <Wireframe title="Screen 2 — Transfer Wizard Step 1: Activity Check & Scenario">
        {`┌─────────────────────────────────────────────────────────────────┐
│  Transfer Student — Step 1 of 5                    TRF-2024-0341 │
├─────────────────────────────────────────────────────────────────┤
│  Student: Rahul Sharma  |  UID: STU-2024-0041                    │
│  Current Course: B.Com  |  Commerce Academy                      │
├─────────────────────────────────────────────────────────────────┤
│  Activity Scan Result                                            │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Fee Receipts       [████████████] 3 receipts found  ✓   │  │
│  │  Attendance         [░░░░░░░░░░░░] No records  —          │  │
│  │  Marks              [░░░░░░░░░░░░] No records  —          │  │
│  │  Exam Form          [░░░░░░░░░░░░] No records  —          │  │
│  │  IA / Practical     [░░░░░░░░░░░░] No records  —          │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ✦ SCENARIO IDENTIFIED: 1A — Same Academy, No Academic Activity │
│  → Student record will be updated in-place.                      │
│  → Paid amount will move to Excess Fee Ledger.                   │
│                                                                   │
│              [Cancel Transfer]          [Next: Select Course ▶]  │
└─────────────────────────────────────────────────────────────────┘`}
      </Wireframe>

      <Wireframe title="Screen 3 — Course Selection">
        {`┌─────────────────────────────────────────────────────────────────┐
│  Transfer Student — Step 2 of 5: Select Target Course            │
├─────────────────────────────────────────────────────────────────┤
│  Target Academy  [○ Same Academy  ● Different Academy]           │
│                                                                   │
│  Academy        [ Commerce Academy            ▾]                 │
│  Course/Program [ BBA (Bachelor of Bus. Admin) ▾]                │
│  Batch          [ 2024-27                     ▾]                  │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Target Course Summary                                    │  │
│  │  BBA — Commerce Academy  |  Batch: 2024-27                │  │
│  │  Seats Available: 12 of 60                                │  │
│  │  Fee Structure: ₹ 48,000 / year (3 instalments)          │  │
│  │  Status: ● Active                                         │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                   │
│  ⚠ Student is already enrolled in B.Com under the same academy.  │
│  Please ensure transfer intent is confirmed.                     │
│                                                                   │
│   [◀ Back]                              [Next: Impact Preview ▶] │
└─────────────────────────────────────────────────────────────────┘`}
      </Wireframe>

      <Wireframe title="Screen 4 — Fee Adjustment Preview">
        {`┌─────────────────────────────────────────────────────────────────┐
│  Transfer Student — Step 3 of 5: Fee Adjustment Preview          │
├─────────────────────────────────────────────────────────────────┤
│  FEE MOVEMENT SUMMARY                                            │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Paid against B.Com (old)        ₹ 35,000                │  │
│  │  New Fee (BBA, Instalment 1)     ₹ 16,000                │  │
│  │  ──────────────────────────────────────────               │  │
│  │  Excess to Ledger                ₹ 19,000                │  │
│  │  Auto-Adjustment (Instalment 2)  ₹ 16,000                │  │
│  │  Remaining Excess after Adj.     ₹  3,000                │  │
│  │                                                           │  │
│  │  ⚠ ₹3,000 will remain in Excess Ledger. Finance may      │  │
│  │    initiate refund if no future dues exist.               │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                   │
│  Old fee structure (B.Com) will be deactivated.                  │
│  New fee structure (BBA) will be activated.                      │
│                                                                   │
│  [☐] I acknowledge the fee adjustment summary                    │
│                                                                   │
│   [◀ Back]                             [Next: Transfer Summary ▶]│
└─────────────────────────────────────────────────────────────────┘`}
      </Wireframe>

      <Wireframe title="Screen 5 — Transfer Impact Summary">
        {`┌─────────────────────────────────────────────────────────────────┐
│  Transfer Student — Step 4 of 5: Impact Summary                  │
├─────────────────────────────────────────────────────────────────┤
│  MODULE IMPACT OVERVIEW                                          │
│                                                                   │
│  ● Student Master    UPDATE — Course/Program updated in-place    │
│  ● Admission         UPDATE — Admission record updated           │
│  ● Fee Management    CHANGE — Old structure off, new active      │
│  ● Finance Ledger    ENTRY  — Excess fee journal entry posted    │
│  ● Attendance        NONE   — No records to impact               │
│  ● Marks             NONE   — No records to impact               │
│  ● Exam Module       NONE   — No records to impact               │
│  ● Hostel            NONE   — Not allocated                      │
│  ● Transport         NONE   — Not allocated                      │
│  ─────────────────────────────────────────────────────────────   │
│  ALERTS (require acknowledgement)                                │
│  ⚠ Scholarship check: None applied — clear                      │
│  ⚠ Cross-academy: No — same academy — clear                     │
│                                                                   │
│  Transfer Reason:  [Select Reason           ▾]  (required)       │
│  Notes:            [                            ]                │
│                                                                   │
│   [◀ Back]                          [Submit for Approval →]      │
└─────────────────────────────────────────────────────────────────┘`}
      </Wireframe>

      <Wireframe title="Screen 6 — Confirmation Popup">
        {`┌─────────────────────────────────────────────────────────────────┐
│                                                                   │
│   ┌───────────────────────────────────────────────────────────┐  │
│   │  Confirm Transfer Request                            [✕]  │  │
│   ├───────────────────────────────────────────────────────────┤  │
│   │                                                           │  │
│   │  You are about to submit Transfer Request                 │  │
│   │  TRF-2024-0341 for approval.                              │  │
│   │                                                           │  │
│   │  Student: Rahul Sharma (STU-2024-0041)                   │  │
│   │  From:    B.Com → BBA                                     │  │
│   │  Academy: Commerce Academy (same)                        │  │
│   │  Scenario: 1A — No Academic Activity                     │  │
│   │                                                           │  │
│   │  This action will:                                        │  │
│   │  ✓ Submit to Finance Controller for approval             │  │
│   │  ✓ Lock student record until approval/rejection          │  │
│   │  ✗ NOT execute any module changes yet                    │  │
│   │                                                           │  │
│   │  [Cancel]              [Confirm & Submit for Approval]   │  │
│   └───────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘`}
      </Wireframe>

      <Wireframe title="Screen 7 — Success Screen">
        {`┌─────────────────────────────────────────────────────────────────┐
│  Transfer Request Submitted                                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│                        ✓                                         │
│              Transfer Request Submitted                          │
│                                                                   │
│  TRF-2024-0341 has been submitted for approval.                  │
│                                                                   │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Approval Required From:                                  │  │
│  │  1. Finance Controller             Status: Pending 🕐     │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                   │
│  What happens next?                                               │
│  • Finance Controller will receive an email + in-app alert.      │
│  • Student record is locked until approval or rejection.         │
│  • You will be notified when action is taken.                    │
│                                                                   │
│  [View Transfer Request]        [Back to Student Detail]         │
└─────────────────────────────────────────────────────────────────┘`}
      </Wireframe>

      <Wireframe title="Screen 8 — Transfer History Screen">
        {`┌─────────────────────────────────────────────────────────────────┐
│  Student: Rahul Sharma  |  UID: STU-2024-0041   [History Tab]    │
├─────────────────────────────────────────────────────────────────┤
│  TRANSFER HISTORY                                                 │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │  TRF-2024-0341   Completed ✓   14 Jan 2024              │    │
│  │  B.Com (Sem 3) → BBA (Sem 1) | Commerce Academy         │    │
│  │  Scenario: 1A  |  Approved by: A. Mehta (Finance)      │    │
│  │  Fee Adj: ₹19,000 to excess  |  [View Details]         │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                   │
│  ACADEMIC JOURNEY TIMELINE                                        │
│  ────────────────────────────────────────────────────────────    │
│  ◉ Aug 2023    Admitted — B.Com, Commerce Academy                │
│  │                                                               │
│  ◎ Jan 2024    Transfer — B.Com → BBA (TRF-2024-0341)          │
│  │                                                               │
│  ◉ Jan 2024    New Journey Begins — BBA, Commerce Academy       │
│                                                                   │
│  [View Old Academic Records (B.Com)]  [View Current (BBA)]       │
└─────────────────────────────────────────────────────────────────┘`}
      </Wireframe>
    </div>
  );
}

function NavigationSection() {
  const flow = [
    { screen: 'Student List', desc: 'Search & select student' },
    { screen: 'Student Detail', desc: 'Overview + Action Menu' },
    {
      screen: 'Transfer Wizard — Step 1',
      desc: 'Activity scan & scenario identification',
    },
    {
      screen: 'Transfer Wizard — Step 2',
      desc: 'Select target academy & course',
    },
    { screen: 'Transfer Wizard — Step 3', desc: 'Fee adjustment preview' },
    {
      screen: 'Transfer Wizard — Step 4',
      desc: 'Impact summary + reason entry',
    },
    { screen: 'Confirmation Popup', desc: 'Final confirmation before submit' },
    {
      screen: 'Transfer Submitted Screen',
      desc: 'TRF ID shown, approval status',
    },
    { screen: 'Approver Inbox (L1)', desc: 'HOD / Academic Head review' },
    { screen: 'Approver Inbox (L2)', desc: 'Finance Controller review' },
    { screen: 'Execution (Background)', desc: 'Atomic module updates' },
    {
      screen: 'Transfer Complete Screen',
      desc: 'Success confirmation, history updated',
    },
  ];

  return (
    <div>
      <SectionTitle
        title="6. Screen Navigation Flow"
        subtitle="How the user moves from screen to screen through the complete transfer flow"
      />
      {flow.map((f, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 12,
            marginBottom: 4,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 8,
                background:
                  i === 0
                    ? '#EEEDFE'
                    : i === flow.length - 1
                    ? '#EAF3DE'
                    : 'var(--color-background-secondary)',
                border: '0.5px solid var(--color-border-tertiary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              {i + 1}
            </div>
            {i < flow.length - 1 && (
              <div
                style={{
                  width: 1.5,
                  height: 16,
                  background: 'var(--color-border-tertiary)',
                  margin: '2px 0',
                }}
              />
            )}
          </div>
          <div style={{ paddingTop: 8 }}>
            <div style={{ fontSize: 14, fontWeight: 500 }}>{f.screen}</div>
            <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>
              {f.desc}
            </div>
          </div>
        </div>
      ))}

      <div style={{ marginTop: 20 }}>
        <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>
          Exit / Abort Paths
        </h3>
        <Table
          headers={['From Screen', 'Action', 'System Response']}
          rows={[
            [
              'Any wizard step',
              'Click Cancel Transfer',
              'Draft request deleted, student record unlocked',
            ],
            [
              'Activity Scan (Step 1)',
              'Scenario 1A/1B detected — no fee paid',
              'Redirect to regular Edit Student with info message',
            ],
            [
              'Approval Inbox',
              'Approver Rejects',
              'Operator notified, transfer rejected, student unlocked',
            ],
            [
              'Execution step failure',
              'Module update fails',
              'Full rollback, error logged, IT notified, operator gets error TRF ID with details',
            ],
          ]}
        />
      </div>
    </div>
  );
}

function RelationshipSection() {
  return (
    <div>
      <SectionTitle
        title="7. Business Relationship Diagram"
        subtitle="Module interconnection during the transfer workflow"
      />
      <Card>
        <pre
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            lineHeight: 1.8,
            color: 'var(--color-text-primary)',
            margin: 0,
          }}
        >
          {`
     STUDENT MASTER (Source of Truth)
            │
            ├──────────────────────────────────────────┐
            │                                          │
       ADMISSION                              TRANSFER MAPPING
       (record updated                        (new record created
        or sealed)                             linking old+new journey)
            │                                          │
     ┌──────┴──────┐                         ┌────────┴────────┐
     │             │                         │                 │
  FEE MGT      ACADEMIC MODULE         OLD JOURNEY        NEW JOURNEY
  (old deact.  (sealed on Scen.2      (preserved,         (new start,
   new applied) new created)           read-only)          writable)
     │             │
FINANCE          ┌──┴───────────┐
LEDGER           │              │
(excess       ATTENDANCE     MARKS/EXAM
 journal)     (sealed)       (sealed)
     │
     │── HOSTEL (release/review)
     │── TRANSPORT (release/review)
     │── LIBRARY (flag for review)
     │
SCHOLARSHIP (flag for eligibility re-check)
     │
APPROVAL WORKFLOW (initiates chain based on scenario)
     │
     ├── L1: HOD / Academic Head
     ├── L2: Finance Controller
     └── L3: Principal (Scenario 2B only)
     │
AUDIT LOGS (immutable trail, all module events)
     │
NOTIFICATIONS (student, parent, HOD, finance, admin)
     │
REPORTS (strength register, fee report, transfer register)
`}
        </pre>
      </Card>
    </div>
  );
}

function ModuleImpactSection() {
  const modules = [
    {
      name: 'Student Master',
      color: 'purple',
      why: 'Core record holder — course/program change originates here',
      changes:
        'Scenario 1: Course field updated, academy updated if cross-academy. Scenario 2: Record sealed (read-only), new record linked via Transfer Mapping.',
      unchanged: 'UID, admission date, demographics, contact information',
      dataAction: 'Updated (Scenario 1) / Sealed + Linked (Scenario 2)',
    },
    {
      name: 'Admission',
      color: 'blue',
      why: 'Admission is tied to a specific course — course change requires admission update',
      changes:
        'Scenario 1: Admission record updated with new course/program. Scenario 2: Old admission sealed, new admission record created.',
      unchanged:
        'Original admission date, application number, admission category',
      dataAction: 'Updated or Preserved + New Created',
    },
    {
      name: 'Fee Management',
      color: 'amber',
      why: 'Fee structure is course-specific. Transfer requires old structure deactivation and new structure application.',
      changes:
        'Old fee structure deactivated. New fee structure activated. Paid amount posted to Excess Ledger. Auto-adjustment calculated. Pending dues recalculated.',
      unchanged:
        'Original receipt numbers, payment dates, payment mode, receipt amounts',
      dataAction: 'Old deactivated / New created / Excess calculated',
    },
    {
      name: 'Finance Ledger',
      color: 'amber',
      why: 'Excess fee movement requires a journal entry for audit and accounting compliance',
      changes:
        'Transfer adjustment journal entry created. Excess fee account credited. New fee account debited.',
      unchanged: 'Historical journal entries, bank reconciliation records',
      dataAction: 'New journal entries posted',
    },
    {
      name: 'Attendance',
      color: 'teal',
      why: 'Attendance records are tied to the old course/program and calendar',
      changes:
        'Scenario 1 (no attendance): No change. Scenario 2: Records sealed under old journey, new journey starts fresh.',
      unchanged:
        'All historical attendance records, percentages, reports for old course',
      dataAction: 'Preserved (Scenario 2) / No change (Scenario 1)',
    },
    {
      name: 'Marks & Examination',
      color: 'teal',
      why: 'Marks and exam records are journey-specific',
      changes:
        'Scenario 1: No records exist — no change. Scenario 2: Records sealed under old journey, inaccessible for new course.',
      unchanged: 'All historical marks, grade records',
      dataAction: 'Preserved under old journey',
    },
    {
      name: 'Hostel',
      color: 'coral',
      why: 'Hostel allocation may be campus/academy-specific',
      changes:
        'Same academy: No mandatory change, but flag raised for review. Cross-academy: Must explicitly resolve — release or request new allocation.',
      unchanged: 'Booking history, payment records',
      dataAction: 'Flagged / Released / Transferred per disposition',
    },
    {
      name: 'Reports',
      color: 'gray',
      why: 'Strength register, fee collection, academic reports all include course-level data',
      changes:
        'Old course strength count reduced. New course strength count increased. Transfer Register updated. Fee reports updated.',
      unchanged: 'Historical report snapshots',
      dataAction: 'Live data updated / Historical preserved',
    },
    {
      name: 'Audit Logs',
      color: 'gray',
      why: 'All transfer actions must be immutably logged for compliance and dispute resolution',
      changes:
        'New audit entries created for each module action. Approver actions logged.',
      unchanged: 'Previous audit entries (append-only)',
      dataAction: 'New entries appended (immutable)',
    },
    {
      name: 'Notifications',
      color: 'blue',
      why: 'All stakeholders must be informed of transfer completion',
      changes:
        'Transfer completion notification dispatched to: student, parent, target HOD, finance, institute admin.',
      unchanged: 'Previous notification history',
      dataAction: 'New notifications dispatched',
    },
  ];

  return (
    <div>
      <SectionTitle
        title="8. Module Impact Diagram"
        subtitle="Detailed impact analysis for every module affected by the transfer"
      />
      {modules.map((m, i) => (
        <Card key={i}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 10,
            }}
          >
            <div style={{ fontSize: 15, fontWeight: 500 }}>{m.name}</div>
            {tag(m.dataAction, m.color)}
          </div>
          <Table
            headers={['Aspect', 'Detail']}
            rows={[
              ['Why affected', m.why],
              ['What changes', m.changes],
              ['What stays unchanged', m.unchanged],
            ]}
          />
        </Card>
      ))}
    </div>
  );
}

function FlowchartSection() {
  return (
    <div>
      <SectionTitle
        title="9. Mermaid Flowchart"
        subtitle="Copy the code below and paste into mermaid.live to render the full flowchart"
      />
      <Rule type="info">
        This is compatible with Mermaid Live Editor at mermaid.live — paste the
        code block directly.
      </Rule>
      <MermaidCode
        code={`flowchart TD
    A([Start: Transfer Student clicked]) --> B{Student Active?}
    B -- No --> B1([Block: Activate student first])
    B -- Yes --> C{Active Transfer\\nAlready Pending?}
    C -- Yes --> C1([Block: Show existing TRF ID])
    C -- No --> D[Generate Transfer Request ID\\nAcquire Soft Lock on Student]
    D --> E[Run Activity Check]
    E --> E1{Fee Paid?}
    E1 -- No --> E2([Redirect: Use Edit Student\\nNo transfer needed])
    E1 -- Yes --> F{Academic Activity\\nExists?}
    F -- No --> G{Same Academy?}
    G -- Yes --> G1[Scenario 1A\\nIn-place update]
    G -- No --> G2[Scenario 1B\\nCross-academy update]
    F -- Yes --> H{Same Academy?}
    H -- Yes --> H1[Scenario 2A\\nSeal + New Journey]
    H -- No --> H2[Scenario 2B\\nComplex Cross-Academy]
    G1 --> I[Operator selects target course]
    G2 --> I
    H1 --> I
    H2 --> I
    I --> J{Course valid?\\nSeats available?\\nFee structure exists?}
    J -- No --> J1([Block with specific error])
    J -- Yes --> K[Generate Fee Adjustment Preview]
    K --> L{Exam Registration\\nExists?}
    L -- Yes --> L1{Principal Override\\nAuthorized?}
    L1 -- No --> L2([Block: De-register from exam first])
    L1 -- Yes --> M
    L -- No --> M[Show Impact Summary]
    M --> N[Operator enters reason, acknowledges flags]
    N --> O[Submit for Approval]
    O --> P{Scenario 1A?}
    P -- Yes --> P1[Finance Controller Approval]
    P -- No --> P2{Scenario 1B?}
    P2 -- Yes --> P3[Source Academy Head Approval]
    P3 --> P1
    P2 -- No --> P4{Scenario 2A/2B?}
    P4 -- Yes --> P5[HOD Approval → Level 1]
    P5 --> P6[Academic Head → Level 2]
    P6 --> P1
    P1 --> Q{Approved?}
    Q -- No --> Q1[Reject with reason]
    Q1 --> Q2[Student Unlocked\\nOperator Notified\\nStatus = Rejected]
    Q -- Yes --> R[Re-validate all conditions]
    R --> S{Validation Passes?}
    S -- No --> S1[Abort: Conditions changed\\nNotify operator]
    S -- Yes --> T[Begin Atomic Transaction]
    T --> T1[Update Student Master]
    T1 --> T2[Update Admission Record]
    T2 --> T3[Adjust Fee Structure]
    T3 --> T4[Post Finance Journal Entry]
    T4 --> T5[Resolve Hostel/Transport flags]
    T5 --> T6[Seal Academic Records if Scenario 2]
    T6 --> T7[Create Transfer Mapping]
    T7 --> U{All Steps\\nSucceeded?}
    U -- No --> U1[Rollback entire transaction\\nLog error\\nNotify IT + Operator]
    U -- Yes --> V[Commit Transaction]
    V --> W[Write Immutable Audit Log]
    W --> X[Dispatch Notifications]
    X --> Y([Transfer Complete\\nTRF marked Completed])`}
      />
    </div>
  );
}

function SequenceSection() {
  return (
    <div>
      <SectionTitle
        title="10. Mermaid Sequence Diagram"
        subtitle="Interaction flow between all system actors and modules"
      />
      <Rule type="info">
        Paste into mermaid.live with sequenceDiagram selected.
      </Rule>
      <MermaidCode
        code={`sequenceDiagram
    actor Op as Operator
    participant UI as Transfer UI
    participant SM as Student Module
    participant FM as Fee Module
    participant FIN as Finance Module
    participant AM as Academic Module
    participant HM as Hostel Module
    participant AW as Approval Workflow
    participant AUDT as Audit Log
    participant NOTIF as Notification

    Op->>UI: Click Transfer Student
    UI->>SM: Check student active + transfer lock
    SM-->>UI: Active, no pending transfer
    UI->>SM: Generate TRF ID, acquire soft lock
    SM-->>UI: TRF-2024-0341 created, lock acquired
    UI->>FM: Query: any fee receipts?
    FM-->>UI: Yes — 3 receipts
    UI->>AM: Query: attendance, marks, exam, IA?
    AM-->>UI: No academic activity
    UI-->>Op: Scenario 1A identified — show wizard

    Op->>UI: Select target course BBA
    UI->>FM: Fetch fee structure for BBA
    FM-->>UI: Fee structure: ₹48,000 (3 instalments)
    UI->>FM: Calculate fee adjustment
    FM->>FIN: Compute excess ledger amount
    FIN-->>FM: Excess: ₹19,000
    FM-->>UI: Fee adjustment preview ready

    Op->>UI: Acknowledge, enter reason, submit
    UI->>AW: Route to Finance Controller (Scenario 1A)
    AW->>NOTIF: Notify Finance Controller
    NOTIF-->>UI: Notification dispatched
    UI-->>Op: Submitted — TRF pending approval

    Note over AW: Approval Window

    AW->>AW: Finance Controller approves
    AW->>UI: Approval granted
    UI->>SM: Re-validate conditions
    SM-->>UI: All conditions valid

    UI->>SM: BEGIN ATOMIC TRANSACTION
    SM->>SM: Update course to BBA
    SM->>FM: Deactivate B.Com fee structure
    FM->>FM: Activate BBA fee structure
    FM->>FIN: Post excess ₹19,000 to Excess Ledger
    FIN->>FIN: Create journal entry
    FIN-->>FM: Journal posted
    FM->>HM: Check hostel allocation
    HM-->>FM: Not allocated — clear
    FM-->>SM: Module updates complete
    SM->>SM: Create Transfer Mapping record
    SM->>SM: COMMIT TRANSACTION
    SM->>AUDT: Write immutable audit entry
    AUDT-->>SM: Audit logged

    SM->>NOTIF: Dispatch transfer completion notifications
    NOTIF->>Op: Transfer complete notification
    NOTIF->>Op: Student notified (email/SMS)
    NOTIF->>AW: Finance notified of fee changes
    SM-->>UI: Transfer Complete
    UI-->>Op: Success screen with TRF details`}
      />
    </div>
  );
}

function StateSection() {
  return (
    <div>
      <SectionTitle
        title="11. Mermaid State Diagram"
        subtitle="Student record state transitions throughout the transfer lifecycle"
      />
      <Rule type="info">
        Paste into mermaid.live with stateDiagram-v2 selected.
      </Rule>
      <MermaidCode
        code={`stateDiagram-v2
    [*] --> Active : Student admitted

    Active --> TransferDraft : Operator initiates transfer
    note right of TransferDraft
        TRF ID generated
        Student record soft-locked
        Edit Student course field locked
    end note

    TransferDraft --> TransferPendingApproval : Operator submits
    TransferDraft --> Active : Operator cancels draft

    TransferPendingApproval --> TransferApproved : All approvers approve
    TransferPendingApproval --> TransferRejected : Any approver rejects

    TransferRejected --> Active : Student record unlocked
    note right of TransferRejected
        Rejection reason recorded
        Operator notified
        Student can initiate new transfer
    end note

    TransferApproved --> TransferExecuting : System begins atomic execution
    note right of TransferExecuting
        All modules updating
        Student hard-locked
        No operations permitted
    end note

    TransferExecuting --> TransferFailed : Any module update fails
    TransferExecuting --> TransferCompleted : All modules succeed

    TransferFailed --> Active : Full rollback completed
    note right of TransferFailed
        All changes reversed
        Error logged
        IT notified
        Operator informed
    end note

    TransferCompleted --> ActiveNewJourney : Student continues in new course
    note right of TransferCompleted
        TRF record sealed as Completed
        Old journey preserved (Scenario 2)
        Audit trail immutable
        Notifications dispatched
    end note

    ActiveNewJourney --> Active : (label update — same state, new course)
    ActiveNewJourney --> TransferDraft : New transfer may be initiated\n(if institute policy allows)`}
      />
    </div>
  );
}

function EdgeCasesSection() {
  const cases = [
    {
      id: 'EC-01',
      title: 'Partial Fee Paid — Instalment 1 of 3 Only',
      severity: 'medium',
      handling:
        'System detects partial payment. Calculates excess from amount paid only. New fee structure applied with adjusted instalment schedule. Remaining old instalments cancelled. New schedule generated from transfer date.',
    },
    {
      id: 'EC-02',
      title: 'Pending Dues Exist at Time of Transfer',
      severity: 'high',
      handling:
        'Block transfer by default. Institute policy config: (a) block until dues cleared, (b) allow with carry-forward of dues, (c) allow with conversion to new fee structure dues. Finance Controller must explicitly acknowledge.',
    },
    {
      id: 'EC-03',
      title: 'Refund Previously Processed',
      severity: 'high',
      handling:
        'If a refund was processed against the old course, the refunded amount must NOT be re-credited to excess. System must reconcile net paid amount (after refunds) as the basis for excess calculation.',
    },
    {
      id: 'EC-04',
      title: 'Scholarship Applied Against Old Course',
      severity: 'high',
      handling:
        "Transfer flags scholarship as 'Under Review'. Scholarship Coordinator must evaluate: (a) Is new course eligible? (b) Same benefit or different? System holds scholarship in pending state — never silently transfers or cancels without coordinator action.",
    },
    {
      id: 'EC-05',
      title: 'Concession (Merit / Staff / Other) Applied',
      severity: 'medium',
      handling:
        'Concession flagged for review. If concession is policy-based (e.g. staff child), it may auto-carry. If course-specific (e.g. merit-based for specific program), must be re-evaluated. System holds, does not auto-apply or auto-cancel.',
    },
    {
      id: 'EC-06',
      title: 'Hostel Room Allocated — Cross-Academy Transfer',
      severity: 'high',
      handling:
        'Transfer blocked until hostel disposition resolved: (a) Release room — show bed availability in new campus, (b) Retain room if same campus, (c) Request transfer to new campus hostel. Finance must reconcile hostel fee separately.',
    },
    {
      id: 'EC-07',
      title: 'Library Books Issued',
      severity: 'low',
      handling:
        'Library flag raised. Transfer can proceed but librarian receives notification. Student expected to return books or transfer library membership. No blocking — advisory only.',
    },
    {
      id: 'EC-08',
      title: 'Exam Form Already Submitted for Current Semester',
      severity: 'critical',
      handling:
        'Hard block on transfer. Student cannot transfer while exam form is active for the current semester. Options: (a) Complete exam, then transfer, (b) Principal-authorized override to withdraw exam form and proceed. System logs override authorization.',
    },
    {
      id: 'EC-09',
      title: 'Transfer Mid-Semester (Academic Calendar Conflict)',
      severity: 'high',
      handling:
        "System detects active academic period. Warn operator: 'Transfer is mid-semester. New course academic calendar may not align.' Operator must acknowledge. New course starts from next term unless Institute configures mid-semester joins.",
    },
    {
      id: 'EC-10',
      title: 'Cross Academic Year Transfer',
      severity: 'high',
      handling:
        "If transfer spans academic years (e.g. student of 2023-24 joining 2024-25 batch of new course), batch assignment must be manual. System flags: 'Target batch is next academic year. Confirm enrolment batch.' Cannot auto-assume.",
    },
    {
      id: 'EC-11',
      title: 'Cancelled Receipts in History',
      severity: 'medium',
      handling:
        "Cancelled receipts must NOT be included in 'amount paid' calculation for excess computation. System uses only valid, non-cancelled receipt amounts as the paid basis.",
    },
    {
      id: 'EC-12',
      title: 'Duplicate Transfer Attempt (Operator Error)',
      severity: 'medium',
      handling:
        "Once a TRF is in Draft or Pending state, any new Transfer Student initiation for the same student shows: 'TRF-XXXX is already in progress. Open it or cancel it before initiating a new transfer.'",
    },
    {
      id: 'EC-13',
      title: 'Already-Transferred Student — Second Transfer',
      severity: 'medium',
      handling:
        'Second transfer is allowed only if: (a) First transfer is in Completed state, (b) Configurable cooling period has passed (e.g. 30 days), (c) Institute policy allows multiple transfers. System checks transfer count per academic year against policy limit.',
    },
    {
      id: 'EC-14',
      title: 'Inactive Student',
      severity: 'high',
      handling:
        'Transfer blocked. Student must be reactivated first. Reactivation requires separate workflow with approval. Transfer cannot proceed on inactive status.',
    },
    {
      id: 'EC-15',
      title: 'Target Course Inactive / Full',
      severity: 'medium',
      handling:
        'Inactive course: hard block. Full course (no seats): configurable — block or warn with override for authorized users. Override logged to audit.',
    },
    {
      id: 'EC-16',
      title: 'Operator Lacks Transfer Permission',
      severity: 'medium',
      handling:
        'Transfer Student option not visible in Action Menu for operators without the student_transfer permission. Attempting via direct URL returns 403 with proper message. Role-based visibility enforced.',
    },
    {
      id: 'EC-17',
      title: 'Approval Rejected After Long Wait',
      severity: 'medium',
      handling:
        'Student remains locked during approval wait. SLA configured per institute (e.g. 72 hours). If SLA breached, auto-escalation to Principal. Operator can withdraw the TRF if approval is delayed, which unlocks the student.',
    },
    {
      id: 'EC-18',
      title: 'Fee Structure Missing for Target Course',
      severity: 'high',
      handling:
        "Hard block. 'No active fee structure exists for BBA — Academic Year 2024-25. Please configure fee structure before proceeding.' Transfer cannot begin without a complete fee structure for the target course.",
    },
    {
      id: 'EC-19',
      title: 'Transport Route Allocated — Cross-Campus',
      severity: 'medium',
      handling:
        'Transport flag raised. Same handling as hostel: resolve before or during transfer. Route automatically released if cross-campus. New route request must be raised separately.',
    },
    {
      id: 'EC-20',
      title: 'Internet Failure During Execution',
      severity: 'critical',
      handling:
        'Transaction atomicity handles this: if execution is interrupted, the DB transaction is rolled back on reconnect. The TRF remains in Approved state and can be re-executed. System prevents partial execution from being committed.',
    },
  ];

  const severityColor = {
    critical: 'red',
    high: 'coral',
    medium: 'amber',
    low: 'teal',
  };

  return (
    <div>
      <SectionTitle
        title="12. Edge Cases"
        subtitle="20 critical edge cases with resolution strategies"
      />
      {cases.map((c) => (
        <Card key={c.id}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: 8,
              gap: 8,
              flexWrap: 'wrap',
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: 8,
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              {tag(c.id, 'gray')}
              <span style={{ fontSize: 14, fontWeight: 500 }}>{c.title}</span>
            </div>
            {tag(c.severity.toUpperCase(), severityColor[c.severity])}
          </div>
          <div
            style={{
              fontSize: 13,
              color: 'var(--color-text-secondary)',
              lineHeight: 1.6,
            }}
          >
            {c.handling}
          </div>
        </Card>
      ))}
    </div>
  );
}

function ImpactAnalysisSection() {
  return (
    <div>
      <SectionTitle
        title="13. Impact Analysis"
        subtitle="Complete impact across all dimensions of the ERP"
      />

      <h3 style={{ fontSize: 15, fontWeight: 500, marginBottom: 10 }}>
        Impacted Modules
      </h3>
      <Table
        headers={['Module', 'Impact Level', 'Nature of Impact']}
        rows={[
          [
            'Student Master',
            tag('HIGH', 'red'),
            'Course field updated or record sealed and new journey linked',
          ],
          [
            'Admission',
            tag('HIGH', 'red'),
            'Record updated or new record created for new journey',
          ],
          [
            'Fee Management',
            tag('CRITICAL', 'red'),
            'Old structure deactivated, new applied, excess calculated',
          ],
          [
            'Finance Ledger',
            tag('HIGH', 'coral'),
            'Adjustment journal entries, excess ledger movements',
          ],
          [
            'Academic Module',
            tag('HIGH', 'coral'),
            'Records sealed (Scenario 2), new journey shell created',
          ],
          [
            'Hostel',
            tag('MEDIUM', 'amber'),
            'Flag raised, disposition required for cross-campus',
          ],
          [
            'Transport',
            tag('MEDIUM', 'amber'),
            'Flag raised, route review required',
          ],
          [
            'Library',
            tag('LOW', 'teal'),
            'Notification only — advisory to return/transfer books',
          ],
          [
            'Scholarship',
            tag('HIGH', 'coral'),
            'Placed under review — coordinator must evaluate eligibility',
          ],
          [
            'Reports',
            tag('HIGH', 'coral'),
            'Strength register, fee reports, transfer register updated',
          ],
          [
            'Audit Logs',
            tag('HIGH', 'coral'),
            'Immutable entries for all transfer actions',
          ],
          [
            'Notifications',
            tag('MEDIUM', 'amber'),
            'Multi-stakeholder notifications dispatched',
          ],
          [
            'Approval Workflow',
            tag('HIGH', 'coral'),
            'New approval chain initiated per scenario',
          ],
        ]}
      />

      <h3
        style={{
          fontSize: 15,
          fontWeight: 500,
          marginBottom: 10,
          marginTop: 20,
        }}
      >
        Unaffected Modules
      </h3>
      <Table
        headers={['Module', 'Reason']}
        rows={[
          [
            'Timetable/Scheduling',
            'Timetable is course-level, not student-level — student assignment handled by enrollment',
          ],
          [
            'Procurement / ProcureFin360 (non-fee)',
            'Procurement is not student-linked',
          ],
          ['HR Module', 'Staff records unaffected'],
          [
            'Academic Calendar',
            'Calendar is institute-wide, not student-specific',
          ],
        ]}
      />

      <h3
        style={{
          fontSize: 15,
          fontWeight: 500,
          marginBottom: 10,
          marginTop: 20,
        }}
      >
        Business Process Changes
      </h3>
      <Table
        headers={['Process', 'Before Transfer', 'After Transfer']}
        rows={[
          [
            'Course editing',
            'Edit Student → course field editable',
            'Course field locked when fee/academic activity exists. Only via Transfer workflow.',
          ],
          [
            'Fee collection',
            'Based on old course structure',
            'Based on new course structure with excess adjustment',
          ],
          [
            'Academic reporting',
            'Single journey per student',
            'Multiple journeys possible — Transfer History tab shows all',
          ],
          [
            'Strength count',
            'Old course count includes student',
            'Old course count reduced, new course count increased',
          ],
          [
            'Scholarship processing',
            'Active scholarship applied',
            'Scholarship under review, benefits paused until re-evaluated',
          ],
        ]}
      />

      <h3
        style={{
          fontSize: 15,
          fontWeight: 500,
          marginBottom: 10,
          marginTop: 20,
        }}
      >
        Audit Records to Create
      </h3>
      <Table
        headers={['Event', 'Actor', 'Details Logged']}
        rows={[
          [
            'Transfer Initiated',
            'Operator',
            'TRF ID, timestamp, student UID, from course, to course, scenario',
          ],
          [
            'Approval Action (each level)',
            'Approver',
            'Approver UID, action (approve/reject), reason, timestamp',
          ],
          [
            'Module Update (each module)',
            'System',
            'Module name, old value, new value, timestamp, transaction ID',
          ],
          [
            'Rollback (if occurs)',
            'System',
            'Failed step, error code, rollback confirmation, IT ticket reference',
          ],
          [
            'Transfer Completed',
            'System',
            'Final status, completion timestamp, all module update confirmations',
          ],
        ]}
      />

      <h3
        style={{
          fontSize: 15,
          fontWeight: 500,
          marginBottom: 10,
          marginTop: 20,
        }}
      >
        Reports Affected
      </h3>
      {[
        [
          'Student Strength Register',
          'Counts change — old course −1, new course +1',
        ],
        [
          'Fee Collection Report',
          'Old course dues removed, new course dues added, excess shown',
        ],
        ['Transfer Register', 'New monthly register entry added'],
        [
          'Academic Progress Report',
          'Must now show journey selector (which course/period)',
        ],
        [
          'Scholarship Report',
          'Student removed from active scholarship list, added to under-review',
        ],
        ['Audit Trail Report', 'New entries for entire transfer workflow'],
      ].map(([report, impact], i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '6px 0',
            borderBottom: '0.5px solid var(--color-border-tertiary)',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 500 }}>{report}</span>
          <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
            {impact}
          </span>
        </div>
      ))}
    </div>
  );
}

function UXRecommendationsSection() {
  const recs = [
    {
      category: 'Transfer Initiation UX',
      color: 'purple',
      items: [
        "Show a persistent 'Transfer locked' banner on Student Detail when fee/academic activity exists — don't hide it in a tooltip. Operators should never wonder why Edit doesn't work.",
        "In the Action Menu, show the Transfer Student option with a brief status indicator: '↗ Transfer (Activity exists — full wizard required)' vs '↗ Transfer (Simple mode available)'.",
        "Display the automatically-detected Scenario (1A/1B/2A/2B) immediately with a plain-English description so operators understand what they're doing, not just what to click.",
      ],
    },
    {
      category: 'Wizard & Validation UX',
      color: 'blue',
      items: [
        "Progressive disclosure: show only what's relevant per scenario. Scenario 1A does not need to show Scenario 2 warnings — this reduces cognitive load.",
        "Inline validation in real-time: as soon as an operator selects the target course, instantly show seat availability, fee structure summary, and any flags — don't wait for Next button.",
        "Block buttons when conditions aren't met rather than showing errors on submit. Each Next button should be disabled with a tooltip explaining what's missing.",
        "Provide a 'Save Draft' option so operators can start a transfer, leave, and return without losing progress.",
      ],
    },
    {
      category: 'Fee Adjustment Preview',
      color: 'amber',
      items: [
        'Show the fee adjustment as a visual before-and-after: a side-by-side or clear diff, not just a table of numbers.',
        'Use color coding: excess amount in green (benefit to student), deficit (additional due) in amber, refund recommended in teal.',
        "Show a clear 'What will happen to the money?' section: amount → excess ledger → auto-adjusted → remainder. Operators should be able to explain this to a student without opening another screen.",
        "If refund is recommended (excess > remaining dues), proactively show a 'Recommend Refund — ₹X' notice with a link to initiate the refund after transfer.",
      ],
    },
    {
      category: 'Confirmation & Warning Messages',
      color: 'coral',
      items: [
        "Each flag (scholarship, hostel, exam registration) should have its own acknowledgement checkbox — not one 'I agree to everything'. This creates explicit accountability.",
        "Scenario 2 confirmation should include a prominent: 'The student's B.Com academic records (attendance, marks, exams) will be permanently sealed. They will not be editable after transfer.' — in bold, red-bordered box.",
        "Avoid generic 'Are you sure?' dialogs. Instead: 'You are transferring Rahul Sharma from B.Com to BBA. This will move ₹19,000 to the excess ledger and require Finance approval.' — specific and action-oriented.",
      ],
    },
    {
      category: 'Post-Transfer Visibility',
      color: 'green',
      items: [
        "After transfer, the Student Detail header should show a Transfer History badge: '↗ Transferred from B.Com — Jan 2024'. One click opens the history.",
        'Transfer History tab should show a visual timeline (not just a table) — horizontal or vertical timeline with dated milestones.',
        "Old journey academic records should be accessible but visually distinguished: greyed-out, watermarked 'Historical — B.Com 2023', read-only.",
        'Provide a Transfer Comparison view: side-by-side of old course vs new course key data (fee, attendance %, marks) for the same student — useful for counselors and parents.',
      ],
    },
    {
      category: 'Approver UX',
      color: 'teal',
      items: [
        'Approvers should see a condensed one-page summary, not the full wizard. They need: student name, from/to course, scenario, fee impact, any flags. Everything else is noise.',
        'Rejection must have a structured reason selector + optional notes field — not a free-text-only box. This enables analytics on rejection reasons across the institute.',
        "SLA countdown visible to approvers: 'Awaiting your action — SLA expires in 18 hours.' Urgency communicated without nagging.",
        "Approvers should be able to 'Request Clarification' which pauses the SLA clock and notifies the operator — reduces invalid rejections.",
      ],
    },
    {
      category: 'Audit Visibility UX',
      color: 'gray',
      items: [
        'Provide an inline Audit Trail widget inside the Transfer Detail screen — not just in the global Audit Logs module. Every step, timestamp, actor, and change visible in one place.',
        "Add a 'Transfer Certificate' generation: a PDF document summarizing the transfer — from course, to course, date, approver, fee adjustment — that can be given to the student.",
        "Highlight any operator override in the audit trail with a distinct color badge 'Override — Principal Authorized' rather than burying it as a text note.",
      ],
    },
  ];

  return (
    <div>
      <SectionTitle
        title="14. UX Recommendations"
        subtitle="Product design improvements for a best-in-class transfer experience"
      />
      {recs.map((r, i) => (
        <Card key={i}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 12,
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: {
                  purple: '#7F77DD',
                  blue: '#378ADD',
                  amber: '#EF9F27',
                  coral: '#D85A30',
                  green: '#639922',
                  teal: '#1D9E75',
                  gray: '#888780',
                }[r.color],
              }}
            />
            <h3 style={{ fontSize: 15, fontWeight: 500, margin: 0 }}>
              {r.category}
            </h3>
          </div>
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            {r.items.map((item, j) => (
              <li
                key={j}
                style={{
                  fontSize: 13,
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.7,
                  marginBottom: 6,
                }}
              >
                {item}
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  );
}

// ===================== MAIN APP =====================

export default function App() {
  const [active, setActive] = useState('overview');

  const sectionMap = {
    overview: <OverviewSection />,
    'business-workflow': <BusinessWorkflowSection />,
    'functional-workflow': <FunctionalWorkflowSection />,
    'decision-tree': <DecisionTreeSection />,
    'user-journey': <UserJourneySection />,
    wireframes: <WireframesSection />,
    navigation: <NavigationSection />,
    relationship: <RelationshipSection />,
    'module-impact': <ModuleImpactSection />,
    flowchart: <FlowchartSection />,
    sequence: <SequenceSection />,
    state: <StateSection />,
    'edge-cases': <EdgeCasesSection />,
    'impact-analysis': <ImpactAnalysisSection />,
    'ux-recommendations': <UXRecommendationsSection />,
  };

  return (
    <div
      style={{
        display: 'flex',
        gap: 0,
        minHeight: '100vh',
        fontFamily: 'var(--font-sans)',
      }}
    >
      {/* Sidebar */}
      <div
        style={{
          width: 220,
          flexShrink: 0,
          borderRight: '0.5px solid var(--color-border-tertiary)',
          paddingTop: 16,
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflowY: 'auto',
          background: 'var(--color-background-secondary)',
        }}
      >
        <div
          style={{
            padding: '0 12px 12px',
            borderBottom: '0.5px solid var(--color-border-tertiary)',
            marginBottom: 8,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 500,
              color: 'var(--color-text-tertiary)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              marginBottom: 4,
            }}
          >
            Solution Architecture
          </div>
          <div
            style={{
              fontSize: 13,
              fontWeight: 500,
              color: 'var(--color-text-primary)',
              lineHeight: 1.4,
            }}
          >
            Student Course Transfer Workflow
          </div>
        </div>
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            onClick={() => setActive(s.id)}
            style={{
              display: 'block',
              width: '100%',
              textAlign: 'left',
              padding: '7px 12px',
              fontSize: 12,
              background:
                active === s.id
                  ? 'var(--color-background-primary)'
                  : 'transparent',
              border: 'none',
              borderLeft:
                active === s.id ? '2px solid #7F77DD' : '2px solid transparent',
              cursor: 'pointer',
              color:
                active === s.id
                  ? 'var(--color-text-primary)'
                  : 'var(--color-text-secondary)',
              fontWeight: active === s.id ? 500 : 400,
              lineHeight: 1.4,
            }}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div
        style={{
          flex: 1,
          padding: '24px',
          maxWidth: 'calc(100% - 220px)',
          overflowX: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            marginBottom: 24,
            paddingBottom: 16,
            borderBottom: '0.5px solid var(--color-border-tertiary)',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: 8,
              flexWrap: 'wrap',
              marginBottom: 8,
            }}
          >
            {tag('ERP SaaS', 'purple')}
            {tag('School & College Management', 'blue')}
            {tag('Solution Architecture', 'teal')}
            {tag('v1.0', 'gray')}
          </div>
          <h1
            style={{
              fontSize: 22,
              fontWeight: 500,
              margin: '0 0 4px',
              color: 'var(--color-text-primary)',
            }}
          >
            Student Course / Program Transfer
          </h1>
          <p
            style={{
              fontSize: 14,
              color: 'var(--color-text-secondary)',
              margin: 0,
            }}
          >
            Enterprise feature design — Business Analysis · Workflow · UX
            Architecture
          </p>
        </div>

        {sectionMap[active]}
      </div>
    </div>
  );
}
